<script setup lang="ts">
import { site } from '~/data/site'

useSeoMeta({
  title: 'Politique de confidentialité',
  description: `Comment ${site.name} traite les données personnelles transmises via le site.`,
  robots: 'noindex, follow'
})
</script>

<template>
  <div>
    <UiPageHero eyebrow="Informations" title="Politique de confidentialité" />
    <section class="section">
      <div class="container legal">
        <h2>Responsable du traitement</h2>
        <p>
          {{ site.legal.name }}, entrepreneur individuel, {{ site.legal.address }}, joignable à l'adresse
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>.
        </p>

        <h2>Données collectées</h2>
        <p>
          Via le formulaire de réservation : nom, adresse e-mail, téléphone (facultatif), type et date de l'événement,
          lieu, nombre d'invités et contenu de votre message.
        </p>

        <h2>Finalité et base légale</h2>
        <p>
          Ces données servent uniquement à répondre à votre demande et à établir un devis. Le traitement repose sur
          votre consentement, donné en cochant la case du formulaire.
        </p>

        <h2>Destinataires</h2>
        <p>
          Les données sont destinées exclusivement à {{ site.name }}. Elles transitent par notre prestataire d'envoi
          d'e-mails (Resend) et ne sont jamais vendues ni cédées à des tiers.
        </p>

        <h2>Durée de conservation</h2>
        <p>
          Les demandes sans suite sont conservées au maximum 3 ans après le dernier contact. Les données liées à une
          prestation sont conservées pendant la durée légale applicable aux documents comptables.
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de portabilité de vos
          données. Pour l'exercer, écrivez à <a :href="`mailto:${site.email}`">{{ site.email }}</a>. Vous pouvez
          également introduire une réclamation auprès de la CNIL (cnil.fr).
        </p>

        <h2>Cookies</h2>
        <p>
          Ce site n'utilise aucun cookie de mesure d'audience ni de publicité. Si un outil de suivi est ajouté par la
          suite, un bandeau vous demandera votre accord au préalable.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.legal {
  max-width: 820px;
  color: var(--muted);
}

.legal h2 {
  margin: 28px 0 10px;
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 400;
  font-size: 1.3rem;
  color: var(--cream);
}

.legal h2:first-child {
  margin-top: 0;
}

.legal p {
  margin: 0 0 12px;
}

.legal a {
  color: var(--gold);
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
