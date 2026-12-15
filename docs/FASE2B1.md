# FASE 2B-1 - Rete di sicurezza cloud

Base: `09eb26d0ba7ec8cdc5e793adf2e3d542673027aa`.
Candidato: `ttr-clean-fase2b1`.

Stato: **PASS misurato su GitHub Actions**. Node 22.16.0, runtime identico: 2110 file, baseline 158/158 e candidato 192/192. Nessun fail, skip, TODO o cancel.

| Gruppo | Test aggiunti |
|---|---:|
| Schema e migrazioni | 4 |
| Account | 4 |
| Contratto HTTP | 6 |
| Backup e CAS | 4 |
| Bridge e settlement | 8 |
| Ricompense | 8 |
| Totale | 34 |

Baseline misurata: 158/158; candidato misurato: 192/192 (158 + 34).

Nessun test precedente viene modificato o escluso.

package.json cambia esclusivamente per aggiungere
test:cloud al comando npm test esistente.

Nessuna nuova dipendenza.

I test usano cartelle temporanee, account sintetici,
clock iniettato e porte HTTP effimere loopback.

Il fault injection usa trigger SQL sul DB temporaneo.

Il confronto runtime verifica 2110 file, modalita,
SHA-256 e byte effettivi.

Nessuna modifica a src/, assets/, config/ o vecchi test.
Nessun dato reale, deploy, merge o Altare.

## Elenco dei casi

- G1.01 Schema 38 tabelle, 51 indici, zero licenze.
- G1.02 Migrazioni legacy e conservazione delle righe.
- G1.03 Ripristino proof pending e tabelle legacy.
- G1.04 Foreign key, nickname e vincoli wallet.
- G2.01 Registrazione, normalizzazione e hash.
- G2.02 Persistenza sessione, scadenza e logout.
- G2.03 Recovery e revoca delle credenziali.
- G2.04 Isolamento dei profili.
- G3.01 Health, header e CORS.
- G3.02 Auth delle route e ghost legacy disabilitati.
- G3.03 Confine trusted host.
- G3.04 Registrazione, profilo e recovery HTTP.
- G3.05 Parsing, limiti e trial disabilitato.
- G3.06 Rate limit e reset temporale.
- G4.01 Backup offline CAS.
- G4.02 Backup Carriera v2/v3.
- G4.03 Rifiuto backup malformati e troppo grandi.
- G4.04 CAS concorrente e isolamento competitivo.
- G7.01 Ticket monouso, rotazione e scadenza.
- G7.02 Admission e start atomico.
- G7.03 Maintenance e sospensione.
- G7.04 Settlement ranked e idempotenza.
- G7.05 Ranking eliminazione ed eventi.
- G7.06 Caratterizzazione F01, interruzione ranked.
- G7.07 Caratterizzazione F01, retry oltre 24 ore.
- G7.08 Rollback atomico eventi.
- G10.01 Caratterizzazione F02, serializer ranked.
- G10.02 Missioni con fixture trusted.
- G10.03 Casse, ownership e riapertura.
- G10.04 Duplicati e punti.
- G10.05 Acquisti atomici e replay.
- G10.06 Rollback acquisto.
- G10.07 Acquisti e aperture concorrenti.
- G10.08 Chiusura settimanale e premi.

Vedi docs/FASE2B-FINDINGS.md.
Nessuna FASE 2C autorizzata.

## Esito misurato

```json
{
  "before": 158,
  "existing_after": 158,
  "new_cloud": 34,
  "after": 192,
  "runtime_paths": 2110,
  "runtime_identical": true
}
```
