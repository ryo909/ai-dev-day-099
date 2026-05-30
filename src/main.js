import './style.css';

const PROFILE = {
  "day": "Day099",
  "title": "Table Night Layout Composer",
  "description": "映画、ゲーム、作業会の前に、人数・飲み物・道具から卓上の居心地よい配置を作るツール",
  "genre": "productivity",
  "theme": "Custom",
  "story_summary": "人が来る少し前、卓上をどう並べれば過ごしやすいか決めたい時 / 人が来る前に、置く場所と空ける場所を決められる。",
  "tool_name": "Table Night Layout Composer",
  "core_action": "table_layout_compose",
  "twist": "始まる前の卓上が、ちょうどよい余白のある小さな舞台になる。",
  "one_sentence": "映画、ゲーム、作業会の前に、人数・飲み物・道具から卓上の居心地よい配置を作るツール",
  "display_name_ja": "卓上ナイト配置図",
  "purpose_line_ja": "映画、ゲーム、作業会の前に、人数・飲み物・道具から卓上の居心地よい配置を作るツールです。",
  "use_case_line_ja": "人が来る少し前、卓上をどう並べれば過ごしやすいか決めたい時に使います。",
  "how_it_works_line_ja": "卓上配置図と危ない重なりを見る。",
  "simple_steps_ja": [
    "項目を入れる",
    "追加や編集をする",
    "結果を見る"
  ],
  "one_line_concept": "映画、ゲーム、作業会の前に、人数・飲み物・道具から卓上の居心地よい配置を作るツール",
  "value_category": "雰囲気演出",
  "target_moment": "人が来る少し前、卓上をどう並べれば過ごしやすいか決めたい時",
  "user_pain": "飲み物、皿、ケーブル、ゲーム道具が重なり、始まってから何度も動かすことになる。",
  "current_workaround": "なんとなく並べる、来てから動かす、写真検索、余った場所に置く。",
  "why_this_wins": "テーブルサイズ、人数、置きたい物、こぼしたくない物、中央に残す余白を入れると、卓上配置図と危ない重なりが出る。",
  "primary_payoff": "人が来る前に、置く場所と空ける場所を決められる。",
  "repeat_reason": "人数、テーブル、飲み物、遊ぶ道具が毎回違うから。",
  "first_20_seconds_flow": [
    "テーブルサイズと人数を入れる",
    "飲み物、皿、道具、ケーブルを追加する",
    "卓上配置図と危ない重なりを見る"
  ],
  "input_model": "table_size_people_object_rows",
  "tool_shape": "卓上レイアウトコンポーザー",
  "practical_use_requirements": {
    "free_input": true,
    "sample_as_starting_point": true,
    "user_can_add_items": true,
    "user_can_edit_items": true,
    "user_can_delete_items": true,
    "result_changes_with_input": true,
    "fixed_default_choices_only_forbidden": true
  },
  "output_artifact": "卓上配置図と危ない重なりタグ",
  "empty_state_value": "2人映画セットと4人ゲームセットのサンプルを編集すると、配置図が変わる。",
  "delight_hook": "始まる前の卓上が、ちょうどよい余白のある小さな舞台になる。",
  "share_hook": "準備中の卓上配置として招待相手に送れる。",
  "interaction_hook": "最初の20秒で入力に応じた結果が変わる",
  "capture_hook": "上から見たテーブルに飲み物や道具の輪郭が置かれ、中央の余白だけ柔らかく光る画面",
  "media_ready_score": 5,
  "build_to_value_ratio": 4,
  "problem_family": "small_gathering_table_layout",
  "input_mode": "editable_object_layout_rows",
  "interaction_pattern": "topdown_layout_arrange",
  "output_mode": "table_layout_map",
  "output_label": "卓上の置き場所です",
  "visual_shape": "topdown_table_scene",
  "emotional_payoff": "場が始まる前から整って見える",
  "social_angle": "atmosphere",
  "visual_hook": "上から見たテーブルに飲み物や道具の輪郭が置かれ、中央の余白だけ柔らかく光る画面",
  "source_batch_id": "batch-093-099",
  "family": "small_gathering_table_layout",
  "mechanic": "topdown_layout_arrange",
  "input_style": "editable_object_layout_rows",
  "output_style": "table_layout_map",
  "audience_promise": "人が来る前に、置く場所と空ける場所を決められる。",
  "publish_hook": "テーブルサイズ、人数、置きたい物、こぼしたくない物、中央に残す余白を入れると、卓上配置図と危ない重なりが出る。",
  "engine": "brief_locked_rows",
  "interaction_archetype": "topdown_layout_arrange",
  "page_archetype": "object_editor_with_topdown_table",
  "ui_variant": "seating",
  "intro_variant": "table_layout",
  "interaction_model": "editable_table_objects_to_topdown_layout",
  "primary_layout": "object_editor_with_topdown_table",
  "result_presentation_style": "table_map_and_overlap_warning",
  "palette_motif": "卓上ナイトネイビー",
  "main_cta": "人が来る前で試す",
  "input_panel_title": "人数・置きたい物・危ない物を足す",
  "sample_panel_title": "映画の卓上で試す",
  "guide_panel_title": "卓上余白の見どころ",
  "hero_panel_label": "上から見た配置図",
  "output_shape": "topdown_table_scene",
  "state_model": "topdown_layout_arrange_state",
  "core_loop": "editable_object_layout_rows -> topdown_layout_arrange -> table_layout_map",
  "component_pack": "topdown_table_scene+table_layout_map",
  "scaffold_id": "locked_brief_workbench",
  "single_shot_text_generator": false,
  "original_twist": "始まる前の卓上が、ちょうどよい余白のある小さな舞台になる。",
  "original_one_sentence": "映画、ゲーム、作業会の前に、人数・飲み物・道具から卓上の居心地よい配置を作るツール",
  "enhancement_source": "",
  "enhancement_candidate_id": "",
  "enhancement_adopted": false,
  "kill_condition": [
    "使う瞬間が一文で言えない",
    "結果物が入力に応じて変わらない",
    "既存ツールの見た目差分だけになる"
  ],
  "plan_scores": {
    "moment_clarity": 5,
    "value_speed": 4,
    "workaround_advantage": 4,
    "output_strength": 5,
    "repeatability": 5,
    "delight_shareability": 5,
    "build_efficiency": 4
  },
  "portfolio_decision": "Pass",
  "biggest_weakness": "前週の部屋ムード調合と近く見えるリスク",
  "revision_note": "照明や気分ではなく、卓上の物理配置と危ない重なりに寄せて差別化する。",
  "revise_priorities": [],
  "adopted_next_batch_complexity": false,
  "adopted_next_batch_components": false,
  "adopted_next_batch_enhancement": false,
  "next_batch_plan_source": "",
  "next_batch_slot": null,
  "next_batch_recommended_components": [],
  "next_batch_recommended_enhancement": false,
  "keywords": [
    "雰囲気演出",
    "卓上レイアウトコンポーザー",
    "small_gathering_table_layout"
  ],
  "repo_name": "ai-dev-day-099",
  "pages_url": "https://ryo909.github.io/ai-dev-day-099/",
  "youtube_enabled": false,
  "build_config": {
    "ui_variant": "seating",
    "intro_variant": "table_layout",
    "interaction_model": "editable_table_objects_to_topdown_layout",
    "primary_layout": "object_editor_with_topdown_table",
    "result_presentation_style": "table_map_and_overlap_warning",
    "palette_motif": "卓上ナイトネイビー",
    "main_cta": "人が来る前で試す",
    "input_panel_title": "人数・置きたい物・危ない物を足す",
    "sample_panel_title": "映画の卓上で試す",
    "guide_panel_title": "卓上余白の見どころ",
    "hero_panel_label": "上から見た配置図",
    "output_label": "卓上の置き場所です",
    "theme": {
      "a": "#355cde",
      "b": "#7c3aed",
      "bg": "#f4f7ff",
      "panel": "#ffffff",
      "ink": "#102038"
    },
    "fields": [
      {
        "key": "object",
        "label": "置く物",
        "placeholder": "飲み物"
      },
      {
        "key": "size",
        "label": "大きさ",
        "placeholder": "小 / 中 / 大"
      },
      {
        "key": "risk",
        "label": "注意",
        "placeholder": "こぼれる / ケーブル"
      },
      {
        "key": "person",
        "label": "近くの人",
        "placeholder": "Aさん"
      }
    ],
    "sample": [
      {
        "object": "飲み物",
        "size": "小",
        "risk": "こぼれる",
        "person": "Aさん"
      },
      {
        "object": "紙皿",
        "size": "中",
        "risk": "食べ物",
        "person": "中央"
      },
      {
        "object": "ゲーム札",
        "size": "大",
        "risk": "広げる",
        "person": "全員"
      },
      {
        "object": "充電ケーブル",
        "size": "中",
        "risk": "ケーブル",
        "person": "Bさん"
      }
    ],
    "options": {}
  }
};
let rows = structuredClone(PROFILE.build_config.sample);

const byId = (id) => document.getElementById(id);
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const num = (value, fallback = 0) => {
  const n = Number(String(value ?? '').replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : fallback;
};

function boot() {
  byId('sampleFillBtn')?.addEventListener('click', () => {
    rows = structuredClone(PROFILE.build_config.sample);
    render();
  });
  byId('addRowBtn')?.addEventListener('click', () => {
    const row = {};
    PROFILE.build_config.fields.forEach((field) => { row[field.key] = ''; });
    rows.push(row);
    render();
  });
  render();
}

function render() {
  renderEditor();
  renderResult();
  updateCaptureReady();
}

function renderEditor() {
  const root = byId('rowEditor');
  root.innerHTML = rows.map((row, index) => `
    <article class="edit-row">
      <div class="edit-grid">
        ${PROFILE.build_config.fields.map((field) => `
          <label>
            <span>${esc(field.label)}</span>
            <input data-row="${index}" data-key="${esc(field.key)}" value="${esc(row[field.key])}" placeholder="${esc(field.placeholder)}">
          </label>
        `).join('')}
      </div>
      <button class="tiny-btn" data-delete="${index}">削除</button>
    </article>
  `).join('') || '<div class="empty-state">項目を追加すると、ここから入力できます。</div>';
  root.querySelectorAll('input[data-row]').forEach((input) => {
    input.addEventListener('input', () => {
      rows[Number(input.dataset.row)][input.dataset.key] = input.value;
      renderResult();
      updateCaptureReady();
    });
  });
  root.querySelectorAll('[data-delete]').forEach((button) => {
    button.addEventListener('click', () => {
      rows.splice(Number(button.dataset.delete), 1);
      render();
    });
  });
}

function setHero(value) {
  byId('heroStat').textContent = value;
}

function setLead(value) {
  byId('resultLead').textContent = value;
}

function setStatus(items) {
  byId('statusStrip').innerHTML = items.map((item) => `
    <div class="status-chip"><span>${esc(item.label)}</span><strong>${esc(item.value)}</strong></div>
  `).join('');
}

function renderResult() {
  const zone = byId('briefResultZone');
  if (!rows.length) {
    setHero('未入力');
    setLead(PROFILE.empty_state_value);
    setStatus([{ label: '入力', value: '0件' }, { label: '状態', value: '追加待ち' }, { label: '結果', value: '未生成' }]);
    zone.innerHTML = '<div class="empty-state">自分の項目を追加すると、ここに結果が出ます。サンプルでも試せます。</div>';
    return;
  }
  switch (PROFILE.day) {
    case 'Day093': renderHandoff(zone); break;
    case 'Day094': renderRunway(zone); break;
    case 'Day095': renderPulse(zone); break;
    case 'Day096': renderWall(zone); break;
    case 'Day097': renderClock(zone); break;
    case 'Day098': renderReceipt(zone); break;
    case 'Day099': renderTable(zone); break;
    default: renderGeneric(zone); break;
  }
}

function renderHandoff(zone) {
  const unpacked = rows.filter((row) => !/済|ok|OK/i.test(row.packed || ''));
  setHero(`${unpacked.length}件未梱包`);
  setLead('今日会う順に、持つ袋と渡す相手だけを見ます。');
  setStatus([
    { label: '手渡し', value: `${rows.length}件` },
    { label: '未梱包', value: `${unpacked.length}件` },
    { label: '袋', value: `${new Set(rows.map((r) => r.bag).filter(Boolean)).size}個` }
  ]);
  zone.innerHTML = `
    <div class="route-map">
      <div class="route-line"></div>
      ${rows.map((row, i) => {
        const notPacked = !/済|ok|OK/i.test(row.packed || '');
        return `<div class="route-stop ${notPacked ? 'warn' : ''}">
          <span class="stop-dot">${i + 1}</span>
          <strong>${esc(row.place || '会う場所')}</strong>
          <p>${esc(row.item || '物')} → ${esc(row.person || '相手')}</p>
          <em>${esc(row.bag || '袋未定')} / ${notPacked ? 'まだ入れる' : '入っています'}</em>
        </div>`;
      }).join('')}
    </div>`;
}

function renderRunway(zone) {
  const limit = PROFILE.build_config.options.meetingMinutes || 30;
  let used = 0;
  const fit = [];
  const overflow = [];
  rows.forEach((row) => {
    const minutes = Math.max(1, num(row.minutes, 5));
    if (used + minutes <= limit || /はい|必須|must/i.test(row.must || '')) {
      fit.push({ ...row, minutes, start: used });
      used += minutes;
    } else {
      overflow.push({ ...row, minutes });
    }
  });
  setHero(`${Math.min(used, limit)}/${limit}分`);
  setLead('時間内に入る議題と、退避する議題を分けます。');
  setStatus([
    { label: '時間内', value: `${fit.length}件` },
    { label: '退避', value: `${overflow.length}件` },
    { label: '残り', value: `${Math.max(0, limit - used)}分` }
  ]);
  zone.innerHTML = `
    <div class="runway">
      <div class="runway-track">
        ${fit.map((row) => `<div class="runway-block" style="flex:${row.minutes}">
          <strong>${esc(row.topic || '議題')}</strong><span>${row.minutes}分 / ${esc(row.owner || '担当')}</span>
        </div>`).join('')}
      </div>
      <div class="overflow-stack">
        ${overflow.length ? overflow.map((row) => `<div class="overflow-card"><strong>${esc(row.topic || '議題')}</strong><span>${row.minutes}分を次回へ</span></div>`).join('') : '<div class="ok-card">退避議題なし。今日の時間に収まっています。</div>'}
      </div>
    </div>`;
}

function renderPulse(zone) {
  const action = (row) => {
    const used = num(row.used, 0);
    if (used <= 1 && !row.next) return '一時停止を確認';
    if (used <= 2 && /未定|なし/.test(row.next || '')) return '停止境界';
    if (used >= 6 || row.next) return '続ける理由あり';
    return '更新前に確認';
  };
  const pause = rows.filter((row) => /停止|境界/.test(action(row))).length;
  const total = rows.reduce((sum, row) => sum + num(row.cost, 0), 0);
  setHero(`${pause}件確認`);
  setLead('月額ではなく、使った日と次の予定を一緒に見ます。');
  setStatus([
    { label: '月額合計', value: `¥${total.toLocaleString()}` },
    { label: '停止確認', value: `${pause}件` },
    { label: 'サービス', value: `${rows.length}件` }
  ]);
  zone.innerHTML = `<div class="pulse-list">
    ${rows.map((row) => {
      const used = Math.max(0, num(row.used, 0));
      const pct = Math.min(100, used * 10);
      const label = action(row);
      return `<div class="pulse-row ${/停止|境界/.test(label) ? 'warn' : ''}">
        <div><strong>${esc(row.service || 'サービス')}</strong><span>¥${num(row.cost, 0).toLocaleString()} / 更新 ${esc(row.renewal || '未定')}</span></div>
        <div class="pulse-bar"><span style="width:${Math.max(8, pct)}%"></span></div>
        <em>${esc(label)}</em>
      </div>`;
    }).join('')}
  </div>`;
}

function renderWall(zone) {
  const maxX = 180;
  const maxY = 180;
  setHero(`${rows.length}型`);
  setLead('穴を開ける前に、紙型の輪郭と避けたい場所を重ねます。');
  setStatus([
    { label: '紙型', value: `${rows.length}枚` },
    { label: '避け枠', value: `${rows.filter((r) => r.avoid).length}件` },
    { label: '確認', value: '穴位置' }
  ]);
  zone.innerHTML = `<div class="wall-canvas">
    <div class="avoid-zone">スイッチ / 家具を避ける</div>
    ${rows.map((row, i) => {
      const w = Math.max(10, Math.min(45, num(row.w, 30) / 2));
      const h = Math.max(8, Math.min(42, num(row.h, 42) / 2.2));
      const x = Math.max(2, Math.min(82, num(row.x, 40) / maxX * 100));
      const y = Math.max(8, Math.min(76, 100 - num(row.y, 120) / maxY * 100));
      return `<div class="wall-item" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">
        <strong>${esc(row.object || '飾る物')}</strong>
        <span>穴: 左${esc(row.x || '?')}cm / 床${esc(row.y || '?')}cm</span>
      </div>`;
    }).join('')}
  </div>`;
}

function renderClock(zone) {
  const rest = PROFILE.build_config.options.restMinutes || 8;
  const totalWork = rows.reduce((sum, row) => sum + num(row.minutes, 0), 0);
  const total = totalWork + rest;
  const first = rows.find((row) => /低/.test(row.energy || '')) || rows[0];
  setHero(`${Math.min(30, total)}分`);
  setLead('片づけだけでなく、休憩を含めて今日戻す量を決めます。');
  setStatus([
    { label: '片づけ', value: `${totalWork}分` },
    { label: '休憩', value: `${rest}分` },
    { label: '最初', value: first?.zone || '未定' }
  ]);
  const segments = [...rows.map((r) => ({ label: r.zone || '場所', minutes: num(r.minutes, 0), cls: /低/.test(r.energy || '') ? 'soft' : '' })), { label: '休憩', minutes: rest, cls: 'rest' }];
  let start = 0;
  zone.innerHTML = `<div class="clock-layout">
    <div class="clock-face">
      ${segments.map((seg) => {
        const deg = total ? (seg.minutes / total) * 360 : 0;
        const html = `<div class="clock-seg ${seg.cls}" style="--start:${start}deg;--size:${deg}deg"></div>`;
        start += deg;
        return html;
      }).join('')}
      <div class="clock-center"><strong>30</strong><span>min reset</span></div>
    </div>
    <div class="clock-cards">
      ${rows.map((row) => `<div class="mini-card"><strong>${esc(row.zone || '場所')}</strong><span>${esc(row.tomorrow || '明日困る物')} / ${esc(row.energy || '体力')}</span></div>`).join('')}
    </div>
  </div>`;
}

function renderReceipt(zone) {
  const total = rows.reduce((sum, row) => sum + num(row.price, 0), 0);
  const payers = [...new Set(rows.map((row) => row.payer).filter(Boolean))];
  const per = payers.length ? Math.round(total / payers.length) : 0;
  setHero(`¥${total.toLocaleString()}`);
  setLead('金額だけでなく、内訳と軽い一言が一枚で送れます。');
  setStatus([
    { label: '合計', value: `¥${total.toLocaleString()}` },
    { label: '払った人', value: `${payers.length}人` },
    { label: '目安', value: `¥${per.toLocaleString()}/人` }
  ]);
  zone.innerHTML = `<div class="receipt-paper">
    <div class="receipt-title">GROUP TAB RECEIPT</div>
    ${rows.map((row) => `<div class="receipt-line"><span>${esc(row.item || '品目')}<small>${esc(row.memo || '')}</small></span><strong>¥${num(row.price, 0).toLocaleString()}</strong><em>${esc(row.payer || '未定')}</em></div>`).join('')}
    <div class="receipt-total"><span>合計</span><strong>¥${total.toLocaleString()}</strong></div>
    <p class="receipt-note">確認だけお願いします。細かい端数は次回のおやつで調整でもOK。</p>
  </div>`;
}

function renderTable(zone) {
  const riskCount = rows.filter((row) => /こぼ|ケーブル|広げ/.test(row.risk || '')).length;
  setHero(`${riskCount}注意`);
  setLead('始まってから動かす前に、卓上の余白と危ない重なりを見ます。');
  setStatus([
    { label: '置く物', value: `${rows.length}個` },
    { label: '注意', value: `${riskCount}個` },
    { label: '中央', value: '余白あり' }
  ]);
  const positions = [
    [14, 20], [58, 18], [38, 42], [72, 55], [18, 62], [48, 70]
  ];
  zone.innerHTML = `<div class="table-stage">
    <div class="table-empty">中央の余白</div>
    ${rows.map((row, i) => {
      const [x, y] = positions[i % positions.length];
      const warn = /こぼ|ケーブル|広げ/.test(row.risk || '');
      return `<div class="table-object ${warn ? 'warn' : ''}" style="left:${x}%;top:${y}%">
        <strong>${esc(row.object || '置く物')}</strong>
        <span>${esc(row.person || '')} / ${esc(row.risk || '通常')}</span>
      </div>`;
    }).join('')}
  </div>`;
}

function renderGeneric(zone) {
  setHero(`${rows.length}件`);
  setStatus([{ label: '入力', value: `${rows.length}件` }, { label: '状態', value: '反映済み' }, { label: '結果', value: '変化あり' }]);
  zone.innerHTML = rows.map((row) => `<div class="mini-card"><strong>${esc(Object.values(row)[0] || '項目')}</strong><span>${esc(Object.values(row).slice(1).join(' / '))}</span></div>`).join('');
}

function updateCaptureReady() {
  let marker = byId('captureReadyMarker');
  if (!marker) {
    marker = document.createElement('div');
    marker.id = 'captureReadyMarker';
    marker.hidden = true;
    document.body.appendChild(marker);
  }
  const ready = {
    title: Boolean(document.querySelector('[data-ready-role="title"]')),
    primaryCta: Boolean(document.querySelector('[data-ready-role="primary-cta"]')),
    identityBlock: Boolean(document.querySelector('[data-ready-role="identity-block"]')),
    startBlock: Boolean(document.querySelector('[data-ready-role="start-block"]')),
    outputPreview: Boolean(document.querySelector('[data-ready-role="output-preview"]')),
    resultVisible: Boolean(byId('briefResultZone')?.innerText?.trim())
  };
  ready.screenshotReady = Object.values(ready).every(Boolean);
  Object.entries(ready).forEach(([key, value]) => { marker.dataset[key] = String(value); });
  marker.textContent = JSON.stringify(ready);
  window.__CAPTURE_READY__ = ready;
}

boot();
