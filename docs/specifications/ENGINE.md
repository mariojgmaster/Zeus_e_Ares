# Arquitetura, performance e qualidade
ENG-01: React/Vite, shell React estável, motor imperativo encapsulado com montagem/desmontagem; Docker multi-stage Node/Nginx, Compose produção 8080 e dev 5173, healthcheck /healthz. Offline em runtime após servir recursos locais; sem backend/IA generativa ou dependência de API. Microfone localhost/HTTPS. Não minificar worker serializado sem teste. Lockfile e builds reproduzíveis pendentes.
ENG-02: WebGL prioritário; Canvas Worker e Canvas 3D fallback. Texturas/geométricas nativas preservadas. Não diminuir qualidade Máx silenciosamente; Auto é escolha explícita. Recursos binários originais versionados. Manter compatibilidade e liberar workers/bitmaps/listeners.
ENG-03 (experimento reprovado e revertido): 0.33.5 move geração de vegetação para Worker separado com OffscreenCanvas, uma requisição em voo e frame recente, transferência de ImageBitmap e mapa RGBA por ownership; commit atômico de imagem/máscara, chave de cenário/modo/viewport no worker de peixes. Cache de oclusão por peixe/pixel no rasterizador, não recalcular por triângulo. Evitar rasterização síncrona quando worker de peixes está saudável, inclusive durante startup e transições. Fallback limitado se Worker indisponível; pausa temporária de imagem durante troca pode acontecer e precisa ser validada.
ENG-04: metas propostas (não medidas): 60 FPS de tela em dispositivo capaz, frame time p95 <= 20 ms e p99 <= 33.4 ms, nenhuma pausa recorrente > 50 ms em 30s após aquecimento; >=90% do FPS baseline 0.33.2 no mesmo hardware. Medir FPS de peixes separadamente (especialmente software), p50/p95/p99 e long frames, custo ambiente/vegetação/worker, resolução e modo. Meta de software depende do hardware, não esconder baixo FPS de peixes com FPS de UI.
ENG-05: protocolo de comparação 0.33.2 / 0.33.3 / 0.33.4 / 0.33.5: mesmo hardware/navegador/viewport, qualidade Máx, parallax, óptica e corrente ligadas, 10s aquecimento + 30s amostra, três rodadas quando necessário. A/B vegetação e registrar contornos, fluidez de peixe e planta, efeitos e controles. Ver [protocolo anterior](../MVP-0.33.4.md).
ENG-06: CI executa npm test, build, Playwright e Docker health; CI verde não prova FPS em GPU real. Benchmark de referência em GPU física, regressão visual automatizada, estabilidade prolongada, testes de microfone e fallback, tags de homologação, lockfile continuam pendentes quando sem evidência. Nunca aceitar regressão por redução de FPS/qualidade. Priorizar eliminação de gargalos e preservar opções A/B.

ENG-07 (proposta): GPU-first retained scene; WebGL compartilhado, textura estática, malha vegetal deformada por shader, alfa GPU da mesma geometria, física por proxies locais, sem reconstrução ou leitura de mapa completo na CPU. Preservar 0.33.2 como referência estática homologada e 0.33.4 como rollback visual ainda lento. Aprovação por etapas, flag e paridade visual antes de expandir. Ver [ADR-008](../ADR-008-GPU-NATIVE-HABITAT.md).

ENG-08 (0.33.7A candidata): cinco planos pré-graduados residentes no mesmo contexto WebGL dos peixes; máscara RGBA por FBO estático, alfa premultiplicado, recorte e câmera equivalentes; A/B off por padrão. Ponte transitória de composição 2D cacheada preserva ordem dos efeitos; não é GPU-native integral. Ver [especificação](../MVP-0.33.7A.md).
ENG-09: GPU vivo padrão quando suportado; duas passagens GPU e pose compartilhada, sem cópia animada de cenário. Meta 60 FPS, 13 FPS reportados em 0.33.7A Original. Ver MVP-0.33.7B.

ENG-10: oclusão GPU por regiões conservadoras pós-simulação, sem reduzir resolução; máscara estática integral, fallback CPU lazy. Carregar ambiente e atlas em paralelo, aguardar primeiro quadro real. Meta 60 FPS ainda não comprovada; 0.33.7B máximo 17 FPS reportado.

ENG-11 (proposta): performance é gate de lançamento; avaliar renderizador único WebGL2 com Three.js e alternativa raw WebGL2; PixiJS candidato 2D. Diagnóstico opt-in local, medir GPU/CPU/compositor e frame pacing. Ver [ADR-009](../ADR-009-RENDER-PERFORMANCE.md).

ENG-12 (P1 experimental): one active WebGL context for color and fish; depth-ordered composition removes dynamic mask; existing WebGL1-compatible shader retained for isolation. Two Canvas2D overlays remain; validate optical ordering. Three.js/WebGL2 decision pending comparative measurement. See [P1](../P1-UNIFIED-RENDERER.md).

ENG-13: hardware benchmark P0/P1 at ~8.16MP, UHD 630: 13.35 FPS living animated, 12.20 unified animated, 16.93 GPU static best. Color pass ~16ms, ROI mask ~0.90ms, CPU total ~1.88ms (living animated). Pixel budget/compositor hypotheses require controlled sweep. Native Max unchanged; opt-in render-scale experiments only. [Evidence](../PERFORMANCE-P0-P1.md).

ENG-14: P1.1 experimental backing-store scale separated from CSS/physics/texture resolution; native area cap and foreground-only isolation; no silent Max downgrade. JSON schema 2 reports measured dimensions, controls, RAF/CPU/GPU. [P1.1](../P1.1-PIXEL-BUDGET.md).

ENG-15: native-area living 37.60 FPS versus 12.79 full, optical-off 18.39 and foreground-half 17.40 at full. P1.2 proposed independent backing budgets and depth-preserving retained static runs; original Max unchanged, visual parity and 60 FPS gates pending. [Results](../PERFORMANCE-P1.1.md).

ENG-16: P1.2 opt-in retained static runs; no crossing plants/depth, bounded union overdraw, persistent textures; independent fish/habitat/tank/foreground backing with original mask and geometry. Paired benchmark and visual approval required. [P1.2](../P1.2-INTELLIGENT-RETAINED.md).

ENG-17: P1.2 balanced 45.81 FPS, native-soft 45.58; retained native 38.14. Cache-only gains small, color GPU time essentially unchanged at native; foreground half-native area is leading opportunity. P1.3 optics proposal; no lower fish/scene budgets without approval. [Results](../PERFORMANCE-P1.2.md).

ENG-18: bounded optical cache, same-context GPU premultiplied screen light pass, original fallback and paired measurements, retain foreground order and fish budgets. [P1.3](../P1.3-OPTIMIZED-OPTICS.md).

ENG-19: opt-in P2 candidate uses balanced GPU Living retained reference optics; actual fallback status; P3 triple 30s and 15min soak diagnostics, explicit quantitative gates, no automated product approval. [P2](../P2-PRODUCTION-RENDERER.md).

ENG-20: optional auxiliary tank half-native linear scale only in GPU Living, original profile restoration for fallback, lazy base bitmap; paired optical/buffer benchmark. [P2.1](../P2.1-AUXILIARY-COMPOSITION.md).

ENG-21: P2.2 local review validates P2.1 actual settings and paired measurements; provisional recommendation only after extended sample, stable reference and same-quality cadence checks. [P2.2](../P2.2-CANDIDATE-REVIEW.md).

ENG-22: P2.1/P2.2 quick physical evidence supports balanced-soft/gpu as manual candidate (49.65 FPS), but frame cadence and P3 fail; no extra runtime change or default promotion. [Results](../PERFORMANCE-P2.1-P2.2.md).

ENG-23: P3.1 proposed trace and instrumented/uninstrumented comparison at identical budgets; investigate mask ROI coverage without alpha parity regression. [Evidence](../PERFORMANCE-P3-EXTENDED.md).


P3.1 candidate: paired full/light profiling and conservative disjoint mask ROI, trace markers and cadence correlation; inspection smoke synchronized with explicit states; no promotion or physical FPS claim. See [P3.1](../P3.1-FRAME-PACING.md).

ENG-24: P3.1 physical diagnostic 51.57 FPS best, reference drift 38.75/59.90%, zero split planes across all samples. No promotion; compositor trace and controlled trial next. [Results](../PERFORMANCE-P3.1.md).


Chrome trace evidence: normal candidate 59.81 animation callbacks/s, 58.48 presentation events/s (unique timestamps), ~24.54s, not P3 approval. Next minimal RAF-only comparison, no speculative compositor rewrite or quality reduction. [Trace analysis](../PERFORMANCE-CHROME-TRACE.md).


P3.1.2 candidate: minimal numeric RAF collector, mirrored full/light/minimal comparison, explicit minimal release route with unchanged P3 thresholds. No renderer promotion or measured gain. [Specification](../P3.1.2-MINIMAL-INSTRUMENTATION.md).


ENG-24 (P3.2 candidate): reduce recurring application-level allocations from the active frame path without changing behavior: fixed-roster fish pose/mask/depth-order scratch plus reusable living pose/wake and default union-mask records, scalar current-field evaluation, in-place food/ripple compaction, persistent depth/parallax arrays. This is targeted reduction, not a zero-allocation guarantee. Preserve all existing rendering modes and visual/biological state. Require CI, same-device before/after A/B, long-frame tails, and visual/behavioral regression before further batching/LOD work. See [P3.2](../P3.2-FRAME-ALLOCATION-REDUCTION.md).
