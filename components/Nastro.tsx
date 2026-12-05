/** Nastro che scorre con le specialità dell'atletica. Decorativo: i lettori di schermo leggono l'elenco una volta. */
const SPECIALITA = ['Velocità', 'Ostacoli', 'Mezzofondo', 'Salti', 'Lanci', 'Cross', 'Staffette', 'Marcia', 'Strada'];

export default function Nastro({ voci = SPECIALITA }: { voci?: string[] }) {
  const giro = (nascosto: boolean) => (
    <ul className="nastro__giro" aria-hidden={nascosto || undefined}>
      {voci.map((v) => (
        <li key={v}>{v}</li>
      ))}
    </ul>
  );
  return (
    <div className="nastro" role="region" aria-label="Specialità">
      <div className="nastro__binario">
        {giro(false)}
        {giro(true)}
      </div>
    </div>
  );
}
