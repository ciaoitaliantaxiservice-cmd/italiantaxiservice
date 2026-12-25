import Icon from './Icon';
import { Marker } from './Placeholders';
import { fleet, vehicleClassLabel } from '../data/fleet';
import type { Lang } from '../data/i18n';

/**
 * The vehicle capacity table (owner's figures, 25 Dec 2026), shown wherever
 * the fleet appears: the homepage "Vehicle types" section and the fleet
 * section of every location page. Rows come from src/data/fleet.ts, so every
 * page shows the same numbers; a car without confirmed `capacity` is left
 * out, and a missing hand-bag count shows its [[VEHICLE:{id}-hand-bags]]
 * marker. No price column: prices are not shown.
 *
 * One real <table> for search engines and screen readers. Below 40rem CSS
 * turns each row into a stacked card (name and class pill on top, then three
 * icon rows); each cell's data-label names it there.
 */
const copy = {
  en: {
    caption: 'Passenger and luggage capacity per vehicle',
    vehicle: 'Vehicle',
    cls: 'Class',
    passengers: 'Max Passengers',
    suitcases: 'Large Suitcases (Checked)',
    handBags: 'Extra Cabin / Hand Bags',
    note: '*A 4th passenger is possible with lighter luggage. Tell us your party size and bags when you ask for a quote and we’ll suggest the right car.',
  },
  it: {
    caption: 'Capienza di passeggeri e bagagli per veicolo',
    vehicle: 'Veicolo',
    cls: 'Classe',
    passengers: 'Passeggeri max',
    suitcases: 'Valigie grandi (in stiva)',
    handBags: 'Bagagli a mano extra',
    note: '*Un 4° passeggero è possibile con bagagli leggeri. Indicateci quante persone e quanti bagagli avete quando richiedete un preventivo e vi consigliamo l’auto giusta.',
  },
} as const;

export default function CapacityTable({ lang, className }: { lang: Lang; className?: string }) {
  const c = copy[lang];
  const rows = fleet.filter((v) => v.capacity);
  return (
    <div className={['cap', className].filter(Boolean).join(' ')}>
      <div className="cap__card">
        <table className="cap__table">
          <caption className="visually-hidden">{c.caption}</caption>
          <thead>
            <tr>
              <th scope="col">{c.vehicle}</th>
              <th scope="col">{c.cls}</th>
              <th scope="col">
                <span className="cap__th">
                  <Icon name="users" />
                  {c.passengers}
                </span>
              </th>
              <th scope="col">
                <span className="cap__th">
                  <Icon name="luggage" />
                  {c.suitcases}
                </span>
              </th>
              <th scope="col">
                <span className="cap__th">
                  <Icon name="briefcase" />
                  {c.handBags}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((v) => {
              const cap = v.capacity!;
              return (
                <tr key={v.id}>
                  <th scope="row" className="cap__name">
                    {v.name[lang]}
                  </th>
                  <td className="cap__cls">
                    <span className={`cap__pill cap__pill--${cap.cls}`}>{vehicleClassLabel[cap.cls][lang]}</span>
                  </td>
                  <td data-label={c.passengers}>
                    <Icon name="users" />
                    <span>{cap.passengers.table[lang]}</span>
                  </td>
                  <td data-label={c.suitcases}>
                    <Icon name="luggage" />
                    <span>{cap.suitcases[lang]}</span>
                  </td>
                  <td data-label={c.handBags}>
                    <Icon name="briefcase" />
                    <span>
                      {cap.handBags ? (
                        cap.handBags.table[lang]
                      ) : (
                        // PLACEHOLDER(VEHICLE:{id}-hand-bags)
                        <Marker type="VEHICLE" id={`${v.id}-hand-bags`} note={v.name.en} />
                      )}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="cap__note">{c.note}</p>
    </div>
  );
}
