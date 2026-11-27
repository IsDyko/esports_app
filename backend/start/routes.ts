/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())
  })
  .prefix('/api/v1')

	router.resource('games', controllers.Games).apiOnly().use(['store', 'update', 'destroy'], [middleware.auth({guards: ['api']}), middleware.admin()])
	router.resource('teams', controllers.Teams).apiOnly().use(['store', 'update', 'destroy'], middleware.auth({guards: ['api']}))
	router.resource('tournaments', controllers.Tournaments).apiOnly().use(['store', 'update', 'destroy'], middleware.auth({ guards:['api'] })).use(['store'], middleware.admin())
	router.resource('tournaments.matches', controllers.Matches).apiOnly().use(['store', 'update', 'destroy'], middleware.auth({ guards:['api'] }))
	router.resource('matches.predictions', controllers.Predictions).apiOnly().use(['index', 'show', 'store', 'update', 'destroy'], middleware.auth({ guards: ['api'] }))

	router.group(() => {
		router.get('/t', [controllers.TeamMembers, 'index'])
		router.get('/:userId', [controllers.TeamMembers, 'show'])
		router.post('/', [controllers.TeamMembers, 'store']).use(middleware.auth({ guards: ['api'] }))
		router.delete('/me', [controllers.TeamMembers, 'leave']).use(middleware.auth({ guards: ['api'] }))
		router.delete('/:userId', [controllers.TeamMembers, 'destroy']).use(middleware.auth({ guards: ['api'] }))
	})
	.prefix('teams/:teamId/members')

	router
  .group(() => {
    router.get('/', [controllers.TournamentsEntries, 'index'])
    router.get('/:id', [controllers.TournamentsEntries, 'show'])
    router.post('/teams/:teamId', [controllers.TournamentsEntries, 'store']).use(middleware.auth({ guards: ['api'] }))
    router.delete('/teams/:teamId', [controllers.TournamentsEntries, 'destroy']).use(middleware.auth({ guards: ['api'] }))
  })
  .prefix('tournaments/:tournamentId/entries')

