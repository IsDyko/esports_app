<template>
  <header class="h-16 border-b border-border-custom bg-background">
    <nav class="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
      <!-- Logo -->
      <RouterLink to="/" class="text-xl font-bold text-primary">
        LA LIGUE
      </RouterLink>

      <!-- Navigation -->
      <div class="hidden items-center gap-8 md:flex">
        <RouterLink to="/">Accueil</RouterLink>
        <RouterLink to="/tournaments" active-class="text-primary" class="text-text-primary transition-colors hover:text-text-secondary">Tournois</RouterLink>
        <RouterLink to="/games">Jeux</RouterLink>
        <RouterLink to="/teams">Équipes</RouterLink>
        <RouterLink to="/predictions">Pronostics</RouterLink>
      </div>

      <!-- Authentification -->
      <RouterLink
        to="/login"
        class="rounded-lg bg-primary px-5 py-2 font-semibold text-background transition-colors duration-300 hover:bg-primary-hover"
      >
        Connexion
      </RouterLink>
    </nav>
  </header>
</template>