
import type { HttpContext } from '@adonisjs/core/http'

import Match from '#models/match'
import Tournament from '#models/tournament'
import TournamentEntry from '#models/tournament_entry'
import Prediction from '#models/prediction'

import {
  matchValidator,
  updateMatchValidator,
} from '#validators/match'

export default class MatchesController {
  /**
   * Lister les matchs d'un tournoi
   */
  async index({ params }: HttpContext) {
    await Tournament.findOrFail(params.tournament_id)

    return await Match.query()
      .where('tournament_id', params.tournament_id)
      .preload('homeEntry', (query) => {
        query.preload('team')
      })
      .preload('awayEntry', (query) => {
        query.preload('team')
      })
      .orderBy('round_number', 'asc')
  }

  /**
   * Afficher un match
   */
  async show({ params }: HttpContext) {
    return await Match.query()
      .where('tournament_id', params.tournament_id)
      .where('id', params.id)
      .preload('tournament')
      .preload('homeEntry', (query) => {
        query.preload('team')
      })
      .preload('awayEntry', (query) => {
        query.preload('team')
      })
      .firstOrFail()
  }

  /**
   * Créer un match
   */
  async store({ params, request, auth, response }: HttpContext) {
    const user = await auth.getUserOrFail()
    const tournament = await Tournament.findOrFail(params.tournament_id)

    // Vérifier les autorisations
    if (tournament.organizerId !== user.id && user.role !== 'admin') {
      return response.forbidden({
        message: "Vous n'êtes pas autorisé à créer un match",
      })
    }

    const payload = await request.validateUsing(matchValidator)

    // Empêcher une équipe de jouer contre elle-même
    if (payload.homeEntryId === payload.awayEntryId) {
      return response.badRequest({
        message: 'Une équipe ne peut pas jouer contre elle-même',
      })
    }

    // Vérifier que les deux inscriptions existent
    const homeEntry = await TournamentEntry.findOrFail(
      payload.homeEntryId
    )

    const awayEntry = await TournamentEntry.findOrFail(
      payload.awayEntryId
    )

    // Vérifier que les inscriptions appartiennent au tournoi
    if (
      homeEntry.tournamentId !== tournament.id ||
      awayEntry.tournamentId !== tournament.id
    ) {
      return response.badRequest({
        message: 'Les deux équipes doivent appartenir à ce tournoi',
      })
    }

    const match = await Match.create({
      ...payload,
      tournamentId: tournament.id,
      status: 'scheduled',
    })

    return response.created(match)
  }

  /**
   * Modifier un match
   */
  async update({ params, request, auth, response }: HttpContext) {
    const user = await auth.getUserOrFail()

    const match = await Match.query()
      .where('tournament_id', params.tournament_id)
      .where('id', params.id)
      .firstOrFail()

    const tournament = await Tournament.findOrFail(
      match.tournamentId
    )

    // Vérifier les autorisations
    if (tournament.organizerId !== user.id && user.role !== 'admin') {
      return response.forbidden({
        message: "Vous n'êtes pas autorisé à modifier ce match",
      })
    }

    const payload = await request.validateUsing(updateMatchValidator)

    // Déterminer les scores après modification
    const homeScore = payload.homeScore ?? match.homeScore
    const awayScore = payload.awayScore ?? match.awayScore

    const newStatus = payload.status ?? match.status

    // Un match terminé doit avoir deux scores
    if (
      newStatus === 'completed' &&
      (homeScore === null ||
        homeScore === undefined ||
        awayScore === null ||
        awayScore === undefined)
    ) {
      return response.badRequest({
        message: 'Les deux scores sont obligatoires pour terminer un match',
      })
    }

    // Mettre à jour le match
    match.merge(payload)
    await match.save()

    return response.ok(match)
  }

  /**
   * Supprimer un match
   */
  async destroy({ params, auth, response }: HttpContext) {
    const user = await auth.getUserOrFail()

    const match = await Match.query()
      .where('tournament_id', params.tournament_id)
      .where('id', params.id)
      .firstOrFail()

    const tournament = await Tournament.findOrFail(
      match.tournamentId
    )

    // Vérifier les autorisations
    if (tournament.organizerId !== user.id && user.role !== 'admin') {
      return response.forbidden({
        message: "Vous n'êtes pas autorisé à supprimer ce match",
      })
    }

    // Protéger les résultats déjà enregistrés
    if (match.status === 'completed') {
      return response.conflict({
        message: 'Impossible de supprimer un match terminé',
      })
    }

    // Éviter de supprimer les pronostics associés
    const existingPrediction = await Prediction.query()
      .where('match_id', match.id)
      .first()

    if (existingPrediction) {
      return response.conflict({
        message: 'Ce match possède déjà des pronostics',
      })
    }

    await match.delete()

    return response.noContent()
  }
}
