/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_tokens.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'profile.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/account/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"logout"]],
    types: placeholder as Registry['profile.access_tokens.destroy']['types'],
  },
  'games.index': {
    methods: ["GET","HEAD"],
    pattern: '/games',
    tokens: [[0,"games"]],
    types: placeholder as Registry['games.index']['types'],
  },
  'games.store': {
    methods: ["POST"],
    pattern: '/games',
    tokens: [[0,"games"]],
    types: placeholder as Registry['games.store']['types'],
  },
  'games.show': {
    methods: ["GET","HEAD"],
    pattern: '/games/:id',
    tokens: [[0,"games"],[1,"id"]],
    types: placeholder as Registry['games.show']['types'],
  },
  'games.update': {
    methods: ["PUT","PATCH"],
    pattern: '/games/:id',
    tokens: [[0,"games"],[1,"id"]],
    types: placeholder as Registry['games.update']['types'],
  },
  'games.destroy': {
    methods: ["DELETE"],
    pattern: '/games/:id',
    tokens: [[0,"games"],[1,"id"]],
    types: placeholder as Registry['games.destroy']['types'],
  },
  'teams.index': {
    methods: ["GET","HEAD"],
    pattern: '/teams',
    tokens: [[0,"teams"]],
    types: placeholder as Registry['teams.index']['types'],
  },
  'teams.store': {
    methods: ["POST"],
    pattern: '/teams',
    tokens: [[0,"teams"]],
    types: placeholder as Registry['teams.store']['types'],
  },
  'teams.show': {
    methods: ["GET","HEAD"],
    pattern: '/teams/:id',
    tokens: [[0,"teams"],[1,"id"]],
    types: placeholder as Registry['teams.show']['types'],
  },
  'teams.update': {
    methods: ["PUT","PATCH"],
    pattern: '/teams/:id',
    tokens: [[0,"teams"],[1,"id"]],
    types: placeholder as Registry['teams.update']['types'],
  },
  'teams.destroy': {
    methods: ["DELETE"],
    pattern: '/teams/:id',
    tokens: [[0,"teams"],[1,"id"]],
    types: placeholder as Registry['teams.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
