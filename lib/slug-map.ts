export const plToEnSlugMap: Record<string, string> = {
  "wyjscie-wspolnika-mniejszosciowego-sp-zoo": "exit-of-minority-shareholder-sp-zoo",
  "odpowiedzialnosc-czlonkow-zarzadu-sp-zoo-decyzje-biznesowe": "liability-of-board-members-sp-zoo-business-decisions",
  "sygnalisci-prog-50-lipiec-2026": "whistleblower-act-50-person-threshold-july-2026",
  "umowy-b2b-kontrola-pip-8-lipca-2026": "b2b-contracts-labour-inspectorate-pip-july-2026",
  "fundacja-rodzinna-po-wecie-prezydenta-2026": "family-foundation-presidential-veto-2026",
  "zarzad-sukcesyjny-jdg": "succession-management-sole-proprietorship",
  "odszkodowanie-opozniony-lot-wakacje-2026": "compensation-delayed-flight-2026",
  "nowelizacja-ksh-akcje-imienne-okaziciel-2026": "ksh-amendment-registered-bearer-shares-2026",
  "e-doreczenia-jdg-1-pazdziernika-2026": "e-delivery-sole-trader-october-2026",
  "ppwr-marka-wlasna-opakowania-2026": "ppwr-private-label-packaging-2026",
  "greenwashing-twierdzenia-srodowiskowe-2026": "greenwashing-environmental-claims-2026",
  "women-on-boards-rownowaga-plci-2026": "women-on-boards-gender-balance-2026",
  "pkd-2025-aktualizacja-krs-2026": "pkd-2025-update-krs-2026",
  "interpretacje-gip-b2b-2026": "gip-interpretations-b2b-2026",
  "nis2-ksc-kto-podlega-2026": "nis2-ksc-registration-2026",
  "odrzucenie-spadku-dlugi": "rejecting-inheritance-debts",
  "ksef-bez-kar-2027-zapowiedz": "ksef-no-penalties-2027-announcement",
  "pip-trzy-miesiace-reformy": "pip-reform-three-months",
  "ksef-kary-rzad-przyjal-projekt": "ksef-penalties-government-adopts-draft",
  "fundacja-rodzinna-a-zachowek": "family-foundation-and-legitim",
  "jan-matusiak-dla-parp-pkd-2025": "jan-matusiak-for-parp-pkd-2025",
  "fundacja-rodzinna-a-sukcesja-firmy": "family-foundation-and-business-succession",
  "pelnomocnictwo-forma-dokumentowa-ksh": "power-of-attorney-documentary-form-ksh",
  "interpretacja-gip-umowa-b2b": "gip-interpretation-b2b-contract",
  "amlr-beneficjent-rzeczywisty-25-procent": "amlr-beneficial-owner-25-percent",
  "testament-ustny-zmiany-w-testamentach": "oral-will-changes-to-wills",
  "dostep-fiskusa-do-rachunkow-bankowych": "tax-authority-access-to-bank-accounts",
  "zyczenia-swiateczne-2026": "seasons-greetings-2026",
};

export const enToPlSlugMap: Record<string, string> = Object.fromEntries(
  Object.entries(plToEnSlugMap).map(([pl, en]) => [en, pl])
);
