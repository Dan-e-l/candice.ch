'use strict';
/* Lektionen: short reading cards per topic, then a check with official questions.
   card = { ic, t:[de,en], p:[de,en], v: optional visual HTML }
   q = question IDs (positions in Q) used for the check at the end. */
const LESSONS = [
  {
    id: 'D1', topic: 'D', title: ['So funktioniert die Schweiz', 'How Switzerland works'],
    cards: [
      { ic: '🏛️', t: ['Drei Ebenen', 'Three levels'],
        p: ['Die Schweiz ist föderalistisch: Bund, Kantone und Gemeinden teilen sich die Macht. Die Gemeinde ist die unterste Ebene, der Bund die oberste.',
            'Switzerland is federal: power is shared by the federal state, the cantons and the municipalities. The municipality is the lowest level, the federal state the highest.'],
        v: `<div class="lv3"><div style="--w:100%;background:var(--rose-soft);color:var(--rose)"><b>1</b> Bund</div><div style="--w:78%;background:var(--teal-soft);color:var(--teal)"><b>26</b> Kantone</div><div style="--w:56%;background:var(--sky-soft);color:var(--sky)"><b>~2200</b> Gemeinden</div></div>` },
      { ic: '🧩', t: ['Wer ist wofür zuständig?', 'Who is responsible for what?'],
        p: ['Jede Ebene hat eigene Aufgaben. Was für alle gleich sein muss, macht der Bund. Was nah bei den Menschen ist, macht die Gemeinde.',
            'Each level has its own tasks. What must be the same for everyone is federal. What is close to people is done by the municipality.'],
        v: `<div class="lrows"><div style="background:var(--rose-soft)"><b style="color:var(--rose)">Bund</b>Militär, Aussenpolitik, Zoll, Geld</div><div style="background:var(--teal-soft)"><b style="color:var(--teal)">Kanton</b>Universität, Polizei, Strassenverkehrsamt</div><div style="background:var(--sky-soft)"><b style="color:var(--sky)">Gemeinde</b>Primarschule, Baubewilligung, Einwohnerkontrolle</div></div>` },
      { ic: '⚖️', t: ['Gewaltenteilung', 'Separation of powers'],
        p: ['Die Macht ist auf drei Gewalten verteilt, damit niemand zu viel Macht hat. Auch der Staat muss sich an die Gesetze halten: Die Schweiz ist ein Rechtsstaat.',
            'Power is split into three branches so no one has too much. The state itself must obey the law: Switzerland is a state under the rule of law.'],
        v: `<div class="lcols"><div><b>Legislative</b>macht Gesetze<span class="en">makes laws</span><i>Parlament</i></div><div><b>Exekutive</b>regiert<span class="en">governs</span><i>Bundesrat</i></div><div><b>Judikative</b>urteilt<span class="en">judges</span><i>Bundesgericht</i></div></div><p class="muted" style="margin:10px 0 0">Die Medien nennt man oft die «vierte Gewalt».<span class="en">The media are often called the "fourth power".</span></p>` },
      { ic: '🏢', t: ['Das Parlament hat zwei Kammern', 'Parliament has two chambers'],
        p: ['Der Nationalrat vertritt das Volk, der Ständerat vor allem die Kantone. Zusammen beraten und beschliessen sie die Gesetze. Gewählt wird alle 4 Jahre.',
            'The National Council represents the people, the Council of States mainly the cantons. Together they debate and pass laws. Elections every 4 years.'],
        v: `<div class="lcols two"><div style="background:var(--rose-soft)"><b class="big2">200</b>Nationalrat<span class="en">by population</span></div><div style="background:var(--teal-soft)"><b class="big2">46</b>Ständerat<span class="en">2 per canton</span></div></div><p class="muted" style="margin:10px 0 0">Gemeinsam (246) wählen sie den Bundesrat und die Bundesrichter.<span class="en">Together they elect the Federal Council and federal judges.</span></p>` },
      { ic: '👥', t: ['Der Bundesrat: 7 statt 1', 'The Federal Council: 7, not 1'],
        p: ['Die Regierung der Schweiz sind 7 Bundesrätinnen und Bundesräte. Sie entscheiden gemeinsam und vertreten Entscheide nach aussen alle gleich – das Kollegialitätsprinzip.',
            'Switzerland is governed by 7 Federal Councillors. They decide together and all defend decisions the same way in public – the principle of collegiality.'],
        v: `<div class="dots7">${'<span></span>'.repeat(7)}</div><p class="muted" style="margin:10px 0 0">Jedes Mitglied leitet ein Departement, z. B. Justiz und Polizei. Die Bundeskanzlerin oder der Bundeskanzler unterstützt den Bundesrat.<span class="en">Each runs a department; the Federal Chancellor supports them.</span></p>` },
      { ic: '✋', t: ['Das Volk hat das letzte Wort', 'The people have the last word'],
        p: ['Mit einer Initiative bringt das Volk etwas Neues in die Verfassung. Mit einem Referendum stoppt es ein neues Gesetz des Parlaments.',
            'With an initiative the people add something new to the constitution. With a referendum they stop a new law passed by parliament.'],
        v: `<div class="lcols two"><div style="background:var(--rose-soft)"><b>Initiative</b><b class="big2">100&nbsp;000</b>Unterschriften<i>Ja braucht Volks&shy;mehr + Stände&shy;mehr</i></div><div style="background:var(--teal-soft)"><b>Referendum</b><b class="big2">50&nbsp;000</b>Unterschriften<i>Ja braucht Volksmehr</i></div></div><p class="muted" style="margin:10px 0 0">Ständemehr = Mehrheit der Kantone.<span class="en">Ständemehr = majority of the cantons.</span></p>` },
      { ic: '🗳️', t: ['Abstimmen in der Praxis', 'Voting in practice'],
        p: ['Abstimmen und wählen dürfen Schweizerinnen und Schweizer ab 18. Das passiert etwa 4-mal im Jahr, immer an einem Sonntag. Die meisten stimmen per Brief ab.',
            'Swiss citizens from 18 may vote and elect. Votes happen about 4 times a year, always on a Sunday. Most people vote by post.'],
        v: `<div class="lcols"><div><b class="big2">18</b>Jahre<span class="en">years</span></div><div><b class="big2">4×</b>pro Jahr<span class="en">a year</span></div><div><b class="big2">✉️</b>per Brief<span class="en">by post</span></div></div><p class="muted" style="margin:10px 0 0">Ohne Schweizer Pass? Eine Petition darf jede Person einreichen.<span class="en">No Swiss passport? Anyone may submit a petition.</span></p>` },
      { ic: '🌊', t: ['Und in Zürich?', 'And in Zurich?'],
        p: ['Der Kanton hat ein Parlament (Kantonsrat) und eine Regierung (Regierungsrat, 7 Mitglieder). Anders als der Bundesrat wird der Regierungsrat direkt vom Volk gewählt.',
            'The canton has a parliament (Kantonsrat) and a government (Regierungsrat, 7 members). Unlike the Federal Council, the Regierungsrat is elected directly by the people.'],
        v: `<div class="lcols two"><div style="background:var(--teal-soft)"><b style="color:var(--teal)">Kanton</b>Kantonsrat<br>Regierungsrat (7)<br>12 Bezirke</div><div style="background:var(--sky-soft)"><b style="color:var(--sky)">Stadt Zürich</b>Gemeinderat = Parlament<br>Stadtrat = Regierung</div></div><p class="muted" style="margin:10px 0 0">In kleinen Gemeinden entscheidet die Gemeindeversammlung, z. B. über das Budget.<span class="en">In small municipalities the assembly of citizens decides, e.g. on the budget.</span></p>` }
    ],
    q: [58, 59, 56, 61, 60, 102, 118, 119, 74, 68, 69, 67, 70, 75, 19, 43, 44, 40, 33, 4, 6, 24, 42, 47, 48, 5, 7, 31, 26, 45, 49, 50, 104, 111, 108, 112, 103, 101, 116, 105]
  }
];
const LESSON_SOON = [['S', 'Sozialstaat & Zivilgesellschaft'], ['H', 'Geschichte'], ['G', 'Geografie'], ['K', 'Kultur & Alltag']];
