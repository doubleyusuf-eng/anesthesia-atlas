/* Gastrointestinal farmakoloji · K3 s. 306–311 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const path = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const group = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  const label = (S, x, y, s, color = 'ink') => S.t(x, y, s, { a: 'middle', c: 'b', renk: color });
  const options = (ad, names) => ({ id: 'mode', ad, liste: names.map(d => ({ d, ad: d })) });
  function flow(S, points, t, color, count) {
    return S.ok(points, { renk: color, w: 1.7 }) + S.akis(points, t, { renk: color, n: count, r: 3.8, hiz: 0.32 });
  }
  function scene(el, title, height, choices, draw, readings) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [480, height + 16], vbDar: [360, height], hareket: true,
      secenek: options('Compare', choices),
      ciz: (S, t, p) => group((S.w - 360) / 2, S.dar ? 0 : 8, draw(S, t, p.mode)),
      metin: p => readings[choices.indexOf(p.mode)],
    });
  }

  VIZ.a20_pariyetal = el => scene(el, 'Two drug targets in the histamine pathway', 270,
    ['Physiology', 'H₂ blockade', 'PPI blockade'], (S, t, mode) => {
      const h2 = mode === 'H₂ blockade', ppi = mode === 'PPI blockade';
      let s = path(S, 'M14 103 Q4 72 28 55 Q60 34 77 63 Q96 86 76 106 Q48 133 14 103Z', 'clin-soft', 'clin')
        + path(S, 'M22 83 Q21 66 36 65 Q51 65 48 80 Q45 96 32 96 Q23 94 22 83Z', 'clin', 'none');
      for (const [x, y] of [ [58,69],[65,78],[58,91],[71,85] ]) s += S.daire(x,y,3,{dolgu:'clin',renk:'clin'});
      s += path(S, 'M124 120 Q144 91 200 94 Q261 91 290 120 Q306 139 320 143 L320 227 Q272 245 214 241 Q145 239 124 212 Q99 174 124 120Z', 'basic-soft','basic')
        + path(S, 'M326 140 Q308 147 313 165 Q319 177 303 187 Q292 197 302 207 Q313 216 325 214 L351 214 L351 140Z','paper','none')
        + path(S,'M321 141 Q307 148 313 165 Q320 178 304 186 Q291 197 302 207 Q311 216 322 215','none','basic',3)
        + path(S,'M155 193 Q160 178 177 183 Q197 187 190 204 Q182 220 164 212 Q151 207 155 193Z','paper','basic')
        + path(S,'M119 141 Q120 132 114 123 L121 117 Q132 128 130 139 L137 131 L144 138 Q135 153 123 152Z','clin-soft','clin',3)
        + flow(S,[ [75,94],[94,104],[116,121] ],t,'clin',2)
        + label(S,63,24,'Paracrine cell') + label(S,139,81,'Histamine','clin')
        + label(S,87,154,'H₂') + label(S,210,261,'Parietal cell')
        + label(S,315,111,'Lumen');
      if (h2) s += path(S,'M109 116 l9 -6 13 13 -7 9Z','crit','crit');
      if (!h2) s += S.ok([ [144,142],[166,143] ], {renk:'basic'});
      s += label(S,209,151,h2 ? 'cAMP' : 'cAMP ↑')
        + path(S,'M292 177 Q283 167 294 160 Q304 157 309 168 L316 173 Q322 182 310 186 L300 181 Q293 187 288 183Z','accent-soft','accent',3);
      if (ppi) s += path(S,'M295 161 l15 16 -6 5 -15 -16Z','crit','crit');
      else s += flow(S,[ [255,166],[286,170],[307,174],[348,174] ],t,'accent',h2 ? 1 : 4);
      return s + label(S,337,202,'H⁺','accent');
    }, [
      'Histamine released from the paracrine cell acts on H₂ receptors to raise cAMP in the parietal cell and increases H⁺ secretion into the lumen. [[K3 s. 306–307]]',
      'The H₂ antagonist competes with histamine. Gastric pH rises and secretion volume falls. [[K3 s. 307–308]]',
      'Even when the H₂ pathway remains active, omeprazole irreversibly blocks the proton pump, the final common pathway. [[K3 s. 308]]',
    ]);

  VIZ.a20_h2_kars = el => scene(el, 'H₂ antagonists and hepatic CYP450', 231,
    ['Cimetidine', 'Ranitidine', 'Nizatidine / famotidine'], (S,t,mode) => {
      const inhibited = mode === 'Cimetidine';
      let s = path(S,'M20 54 C30 20 78 16 109 28 Q126 34 148 30 Q149 46 125 56 Q104 60 91 76 Q82 85 70 75 Q49 67 25 85 Q15 83 20 54Z','clin-soft','clin')
        + path(S,'M92 28 Q78 48 80 71 M83 50 Q96 46 105 42','none','clin',1.5)
        + label(S,219,47,'Hepatic CYP450')
        + path(S,'M155 167 Q127 161 134 131 Q139 110 164 111 Q179 111 181 130 Q182 147 194 145 Q206 144 207 123 Q210 109 227 116 Q252 127 240 157 Q234 171 218 175 Q208 199 181 191 Q160 192 155 167Z','basic-soft','basic',3)
        + path(S,'M150 150 Q152 164 168 163 M213 158 Q226 156 228 143','none','basic')
        + path(S,'M84 77 L134 119 M107 68 L222 111','none','line',1)
        + label(S,75,214,'Substrate') + label(S,286,214,'Metabolite');
      const entry = [ [40,158],[98,153],[145,99],[181,112] ];
      s += flow(S,entry,t,'accent',3);
      if (inhibited) s += path(S,'M180 119 L190 110 L204 118 L202 134 Q191 151 184 135Z','crit','crit')
        + label(S,281,91,'Cimetidine','crit');
      const exit = [ [207,109],[235,97],[263,131],[324,147] ];
      return s + flow(S,exit,t,'clin',inhibited ? 1 : 4);
    }, [
      'Cimetidine inhibits hepatic CYP450. For example, the metabolism of diazepam and warfarin is slowed. [[K3 s. 307]]',
      'Ranitidine does not inhibit hepatic CYP450. [[K3 s. 307–308]]',
      'Nizatidine and famotidine also do not inhibit hepatic CYP450. [[K3 s. 308]]',
    ]);

  VIZ.a20_ppi = el => scene(el, 'Proton pump in the apical membrane', 255,
    ['Active pump', 'Omeprazole'], (S,t,mode) => {
      const off = mode === 'Omeprazole';
      let s = path(S,'M8 130 Q90 119 181 135 T352 127 L352 149 Q268 162 179 151 T8 152Z','basic-soft','basic');
      for (let x=14;x<350;x+=11) {
        if (x>130 && x<226) continue;
        const y = 128 - 4*Math.sin(x/48) + 6*Math.sin((x-110)/87);
        s += path(S,`M${x} ${y+3} l2 6 -2 4 M${x} ${y+19} l-2 -4 2 -4`,'none','basic',1)
          + S.daire(x,y,3,{dolgu:'paper',renk:'basic'}) + S.daire(x,y+21,3,{dolgu:'paper',renk:'basic'});
      }
      s += path(S,'M140 154 C130 143 141 127 139 115 Q131 95 146 89 Q165 83 173 103 L179 123 Q178 137 166 151 Q180 167 175 182 Q163 200 145 188 Q128 183 132 170Z','clin-soft','clin',3)
        + path(S,'M185 112 Q185 88 201 86 Q223 84 219 108 Q209 125 218 146 Q230 162 218 174 Q204 187 192 169 Q177 151 187 133Z','clin-soft','clin',3)
        + label(S,180,25,'Gastric lumen') + label(S,180,242,'Parietal cell')
        + label(S,94,93,'H⁺','accent') + label(S,266,92,'K⁺','basic');
      if (!off) return s + flow(S,[ [101,204],[146,177],[175,141],[167,104],[127,60] ],t,'accent',3)
        + flow(S,[ [237,58],[207,96],[193,133],[211,164],[258,192] ],t,'basic',3);
      return s + path(S,'M158 101 Q163 93 173 98 L182 106 L193 101 L198 111 L181 122 L168 114Z','crit','crit')
        + path(S,'M174 97 L152 61 H94','none','crit',1.5) + label(S,84,52,'Omeprazole','crit');
    }, [
      'K⁺/H⁺ ATPase couples H⁺ secretion from the cell into the lumen to K⁺ exchange. This pump is the final common pathway of acid secretion. [[K3 s. 308]]',
      'Omeprazole, activated in the parietal cell, irreversibly blocks the pump. Acid secretion stops. [[K3 s. 308–309]]',
    ]);

  VIZ.a20_motilite = el => scene(el, 'Tone at the stomach inlet and outlet', 282,
    ['Baseline', 'Metoclopramide'], (S,t,mode) => {
      const drug = mode === 'Metoclopramide';
      let s = path(S,'M169 18 L171 66 Q169 83 155 103 Q144 127 158 150 Q168 164 151 179 Q131 192 97 177 Q73 164 50 176 Q26 188 35 222 L39 236 L57 231 Q47 211 56 201 Q66 193 87 203 Q139 239 197 228 C253 219 295 153 285 98 C278 55 246 40 217 54 Q202 60 198 70 Q190 62 192 18Z','clin-soft','clin',3)
        + path(S,'M208 91 C265 62 280 130 248 166 M213 107 Q254 94 250 130 M239 155 Q217 207 168 210 M220 156 Q207 186 181 195','none','clin',1.7)
        + path(S,'M168 58 Q178 61 177 77 L168 87 M194 60 Q185 69 191 81 L200 91','none','accent',drug?9:4)
        + path(S,'M83 174 Q92 180 97 184 M79 201 Q88 200 94 197','none','accent',drug?4:10)
        + path(S,'M52 68 H139 L166 72 M53 154 L65 154 L82 176','none','muted',1.4)
        + label(S,54,56,drug?'LOS tone ↑':'LOS') + label(S,68,145,drug?'Pylorus relaxes':'Pylorus');
      const stream = [ [190,168],[170,188],[145,198],[118,194],[94,188],[70,184],[52,190] ];
      return s + flow(S,stream,t,'basic',drug?4:2) + label(S,165,267,'Direction of gastric contents','basic');
    }, [
      'Compare the positions of the lower oesophageal sphincter (LOS) at the stomach inlet and the pylorus at the outlet. [[K3 s. 309]]',
      'Metoclopramide increases LOS tone while relaxing the pylorus. Gastric secretion is unchanged. [[K3 s. 309]]',
    ]);

  VIZ.a20_koruma = el => scene(el, 'Protection of the ulcer surface', 235,
    ['Sucralfate', 'Misoprostol'], (S,t,mode) => {
      const coat = mode === 'Sucralfate';
      const surface = 'M8 117 Q57 107 98 116 Q126 116 139 142 Q153 172 181 172 Q211 173 227 141 Q241 115 264 115 Q310 108 352 117';
      let s = path(S,surface+' V206 Q269 200 183 210 Q96 201 8 208Z','clin-soft','clin');
      for (const x of [18,38,58,78,98,247,267,287,307,327]) {
        const y=116+3*Math.cos(x/15);
        s += path(S,`M${x} ${y} q7 -4 14 0 l-1 23 q-6 9 -12 0Z`,'basic-soft','basic',1.2)
          + S.daire(x+7,y+17,2.5,{renk:'basic',dolgu:'basic'});
      }
      if (coat) {
        s += path(S,'M114 114 Q133 119 144 144 Q159 170 181 167 Q207 167 220 144 Q232 121 247 116 Q233 118 221 133 Q204 153 181 153 Q157 155 146 135 Q131 113 114 108Z','accent-soft','accent',2.5)
          + path(S,'M182 155 L192 95 H239','none','accent',1.4)
          + label(S,268,84,'Sucralfate','accent');
      } else {
        s += path(S,surface+' L352 92 Q307 82 266 91 Q227 89 208 126 Q186 154 160 127 Q138 90 100 91 Q52 81 8 94Z','basic-soft','basic',2)
          + label(S,266,72,'Mucus ↑','basic');
      }
      s += flow(S,[ [85,107],[82,88],[72,63],[60,47] ],t,'clin',coat?4:1)
        + label(S,95,36,coat?'H⁺':'H⁺ ↓','clin')
        + label(S,181,198,'Ulcer bed');
      return s;
    }, [
      'Sucralfate forms a protective coating in the lumen. Its effect is particularly marked at the ulcer surface and gastric pH is unchanged. [[K3 s. 310]]',
      'Misoprostol increases mucus secretion and reduces gastric acid secretion. [[K3 s. 311]]',
    ]);
})();
