import { questionnaires } from "../lib/instruments";
import { bandBounds, scoreQuestionnaire } from "../lib/scoring";

export function ScoreGuide() {
  const attention = questionnaires[0];
  const max = attention ? scoreQuestionnaire(attention, {}).max : 0;
  const bounds = bandBounds(max);

  return (
    <div className="flex flex-col gap-3">
      <p className="text-[15px] leading-[1.45] text-ink">
        Svaki dio ima svoje riječi. Broj uz riječ je zbroj tog područja. To nisu pragovi
        dijagnoze. Pažnja kaže koliko se često javlja: slabo, umjereno ili izraženo. Trenutni
        obrasci kažu opisuje li rečenica: slabo, dijelom ili jako. Obrasci kroz život kažu je
        li rečenica vrijedila u jednom razdoblju ili u oba. Raspoloženje i tjeskoba kažu blago,
        osjetno ili teško, za zadnja dva tjedna. San kaže lako, isprekidano ili teško. Loš san može
        povisiti rezultat pažnje. Trauma od šesnaeste godine kaže malo prisutno, prisutno ili jako
        prisutno. Osobnost ima pet crta. Nema dobrog ni lošeg rezultata. Test reakcije mjeri dodir i
        zaustavljanje.
      </p>
      <ul className="flex flex-col gap-2 text-[15px] leading-[1.45] text-ink">
        <li>
          <span className="font-semibold">Slabo izraženo. </span>
          Udio ispod 0,35. Situacije iz pitanja javljaju se rijetko.
        </li>
        <li>
          <span className="font-semibold">Umjereno izraženo. </span>
          Udio od 0,35 do ispod 0,60. Javljaju se povremeno i vrijedi ih spomenuti na pregledu.
        </li>
        <li>
          <span className="font-semibold">Izraženo. </span>
          Udio 0,60 i više. Javljaju se često.
        </li>
      </ul>
      <p className="text-[15px] leading-[1.45] text-ink">
        Primjer za pažnju i impulzivnost. Najviše je {max} bodova. Do {bounds.lowUntil} je slabo,
        od {bounds.midFrom} do {bounds.midUntil} umjereno, od {bounds.highFrom} izraženo. Ostali
        dijelovi imaju svoj maksimum i svoje riječi, napisane uz svaki zbroj.
      </p>
      <p className="text-[15px] leading-[1.45] text-ink">
        Test reakcije broji 40 pokušaja. Kvadrata je 30 i njih treba dodirnuti. Znakova koje treba
        preskočiti je 10. Znak stoji 800 milisekundi.
      </p>
      <ul className="flex flex-col gap-2 text-[15px] leading-[1.45] text-ink">
        <li>
          <span className="font-semibold">Zaustavljanje. </span>
          Dodir na znak koji se preskače: do 1 od 10 je rijetko, 2 ili 3 ponekad, 4 ili više često.
        </li>
        <li>
          <span className="font-semibold">Propušteni kvadrati. </span>
          Do 2 od 30 znači da ste kvadrat uglavnom stigli dodirnuti. Od 3 do 6 kvadrata ostane bez
          dodira. Od 7 kvadrat često ostane bez dodira.
        </li>
        <li>
          <span className="font-semibold">Vrijeme. </span>
          Srednje vrijeme uspjelih dodira. Ispod 300 ms Probir čita kao brzo, od 300 do 500 ms kao
          srednje za ovaj zadatak, iznad 500 ms kao sporije. Dodir nakon 800 ms ne ulazi u zbroj.
        </li>
      </ul>
      <p className="text-[13px] leading-[1.45] text-muted">
        Stručno. Udio je zbroj podijeljen s maksimumom. Pojasevi 0,35 i 0,60 te okviri testa
        reakcije način su na koji Probir prevodi broj u rečenicu. Nisu norme iz priručnika niti
        granica za dijagnozu.
      </p>
    </div>
  );
}
