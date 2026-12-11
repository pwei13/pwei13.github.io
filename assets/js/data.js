/* ==========================================================================
   data.js — 课题组内容数据层
   所有对外文案均为中英双语：{ zh, en }
   论文条目字段：y 年份 / a 作者 / j 期刊 / d 卷页或 DOI / n 备注 / u 链接 / sel 首页精选
   ========================================================================== */

window.LAB = {
  meta: {
    updated: "2026-12-11",
    version: "1.0"
  },

  /* ---------------- 负责人 ---------------- */
  profile: {
    name: { zh: "裴玮", en: "Wei Pei" },
    nameEn: "Wei Pei",
    role: { zh: "副教授 · 博士生导师", en: "Associate Professor · Ph.D. Supervisor" },
    roleShort: { zh: "副教授", en: "Associate Professor" },
    affil: {
      zh: "扬州大学 物理科学与技术学院（集成电路学院）",
      en: "School of Physical Science and Technology (School of Integrated Circuits), Yangzhou University"
    },
    discipline: { zh: "凝聚态物理", en: "Condensed Matter Physics" },
    group: { zh: "团簇物理与计算材料", en: "Cluster Physics & Computational Materials" },
    office: { zh: "物理科学与技术学院 318 室", en: "Room 318, School of Physical Science and Technology" },
    email: "pwei@yzu.edu.cn",
    orcid: "0000-0002-7367-4618",
    orcidUrl: "https://orcid.org/0000-0002-7367-4618",
    rgUrl: "https://www.researchgate.net/profile/Wei-Pei-6/research",
    homeUrl: "https://teacher.yzu.edu.cn/PW/zh_CN/index/497143/list/index.htm",
    address: {
      zh: "中国·江苏省扬州市大学南路 88 号 扬州大学物理科学与技术学院",
      en: "School of Physical Science and Technology, Yangzhou University, 88 Daxue South Road, Yangzhou, Jiangsu, China"
    },
    postcode: "225009",
    tel: "86-0514-87991201",
    intro: [
      {
        zh: "裴玮，扬州大学物理科学与技术学院（集成电路学院）副教授、博士生导师。2017—2022 年就读于大连理工大学物理系（保送直博），师从周思教授（国家优青）与赵纪军教授（长江学者、万人领军），获凝聚态物理理学博士学位；2022 年 7 月入职扬州大学，2024 年 7 月晋升副教授，2026 年 10 月破格遴选为博士生导师。",
        en: "Wei Pei is an Associate Professor and Ph.D. supervisor at the School of Physical Science and Technology (School of Integrated Circuits), Yangzhou University. He received his B.S. in Materials Physics from Northwest Normal University in 2017 and his Ph.D. in Condensed Matter Physics from Dalian University of Technology in 2022, working with Prof. Si Zhou and Prof. Jijun Zhao. He joined Yangzhou University in July 2022, was promoted to Associate Professor in July 2024, and was appointed Ph.D. supervisor in October 2026."
      },
      {
        zh: "课题组以原子精确的配体保护金属团簇为核心体系，围绕「结构—电子结构—激发态动力学—器件功能」这条主线，综合第一性原理计算、非绝热分子动力学与量子输运模拟，理解团簇的发光、磁性、催化与电输运行为，并据此设计单团簇光电子与自旋电子器件。迄今发表 SCI 论文 60 余篇，其中第一/通讯作者 30 篇，累计他引 2700 余次，h 因子 26，4 篇入选 ESI 高被引论文、1 篇入选 ESI 热点论文。",
        en: "The group works on atomically precise ligand-protected metal clusters, following a single thread from structure to electronic structure, excited-state dynamics, and device function. Combining first-principles calculations, nonadiabatic molecular dynamics, and quantum transport simulations, we aim to understand luminescence, magnetism, catalysis, and charge transport in clusters, and to design single-cluster optoelectronic and spintronic devices. He has published over 60 SCI papers (30 as first/corresponding author) with more than 2,700 citations and an h-index of 26; four papers are ESI Highly Cited and one is an ESI Hot Paper."
      }
    ],
    timeline: [
      { t: "2026.10", zh: "博士生导师（破格遴选）", en: "Ph.D. supervisor (early appointment)", place: { zh: "扬州大学", en: "Yangzhou University" } },
      { t: "2024.07", zh: "副教授", en: "Associate Professor", place: { zh: "扬州大学 物理科学与技术学院", en: "School of Physical Science and Technology, YZU" } },
      { t: "2022.07", zh: "讲师", en: "Lecturer", place: { zh: "扬州大学 物理科学与技术学院", en: "School of Physical Science and Technology, YZU" } },
      { t: "2017.09–2022.06", zh: "理学博士 · 凝聚态物理（保送直博）", en: "Ph.D. in Condensed Matter Physics", place: { zh: "大连理工大学（导师：周思、赵纪军）", en: "Dalian University of Technology (Advisors: S. Zhou, J. Zhao)" } },
      { t: "2013.09–2017.06", zh: "理学学士 · 材料物理", en: "B.S. in Materials Physics", place: { zh: "西北师范大学", en: "Northwest Normal University" } }
    ]
  },

  /* ---------------- 关键数据 ---------------- */
  stats: [
    { n: "71", suffix: "+", zh: "SCI 论文", en: "SCI papers", note: { zh: "累计发表", en: "total" } },
    { n: "30", suffix: "", zh: "第一 / 通讯作者", en: "first / corresponding", note: { zh: "独立成果", en: "as lead author" } },
    { n: "2700", suffix: "+", zh: "他引次数", en: "citations", note: { zh: "Web of Science", en: "Web of Science" } },
    { n: "26", suffix: "", zh: "h 因子", en: "h-index", note: { zh: "4 篇 ESI 高被引", en: "4 ESI highly cited" } }
  ],

  /* ---------------- 研究方向 ---------------- */
  research: [
    {
      id: "cluster",
      short: { zh: "配体保护的核壳团簇如何形成超原子壳层，内核与金笼的耦合又如何改写它的激子与偶极。", en: "How ligand-protected core-shell clusters form superatomic shells, and how core-shell coupling rewrites their excitons and dipoles." },
      idx: "01",
      title: { zh: "团簇物理与超原子电子结构", en: "Cluster physics & superatomic electronics" },
      sub: { zh: "几何、壳层与核壳耦合", en: "Geometry, shell closure, core–shell coupling" },
      lead: {
        zh: "原子精确的配体保护金属团簇，是连接原子、分子与宏观凝聚态物质的桥梁。它们的电子结构可以用「超原子」语言描述：自由电子按 1S²1P⁶1D¹⁰… 的壳层填充，表现出类原子的闭壳层稳定性。我们关心的是，当内核换一个原子、配体换一种构型，这套壳层如何重组，以及重组带来的性质改变。",
        en: "Atomically precise ligand-protected metal clusters bridge atoms, molecules and bulk condensed matter. Their electrons can be described in a superatomic language, filling 1S²1P⁶1D¹⁰… shells and exhibiting atom-like closed-shell stability. We ask how this shell structure reorganises when the core atom or the ligand shell is changed, and what property changes follow."
      },
      points: [
        { zh: "核壳型 M@Au₁₂ 团簇的几何构型、电子壳层填充与超原子轨道判定", en: "Geometry, shell filling and superatomic orbital assignment in core–shell M@Au₁₂ clusters" },
        { zh: "内核杂原子与外围金笼的电子耦合强度，及其对激子离域与偶极矩的调控", en: "Core–shell electronic coupling and its control over exciton delocalisation and dipole moment" },
        { zh: "团簇结构稳定性、表面活性位点与配体壳层屏蔽效应的微观机制", en: "Structural stability, surface active sites, and the screening role of the ligand shell" }
      ],
      tags: ["M@Au₁₂", "superatom", "core–shell", "ligand effect"]
    },
    {
      id: "dynamics",
      short: { zh: "发光效率由激发态能量的去向决定——我们在飞秒尺度追踪载流子的俘获、复合与耗散。", en: "Emission efficiency is decided by where excited-state energy goes; we track carrier trapping, recombination and dissipation on femtosecond timescales." },
      idx: "02",
      title: { zh: "激发态动力学与非绝热过程", en: "Excited-state & nonadiabatic dynamics" },
      sub: { zh: "飞秒尺度的能量耗散", en: "Femtosecond energy dissipation" },
      lead: {
        zh: "发光效率的高低，往往不取决于基态有多稳定，而取决于激发态能量在飞秒到皮秒之间走向了哪条通道。我们用非绝热分子动力学在原子尺度追踪载流子的俘获、复合与能量转移，解释量子点与团簇发光的微观机理。",
        en: "Luminescence efficiency is rarely decided by ground-state stability; it is decided by which channel the excited-state energy takes within femtoseconds to picoseconds. Using nonadiabatic molecular dynamics we track carrier trapping, recombination and energy transfer at the atomic scale, explaining the microscopic origin of emission in quantum dots and clusters."
      },
      points: [
        { zh: "非绝热分子动力学（NAMD）模拟载流子俘获、复合与界面能量转移", en: "NAMD simulations of carrier trapping, recombination and interfacial energy transfer" },
        { zh: "量子点发光特性的微观机理与非辐射损失通道的识别", en: "Microscopic origin of quantum-dot emission and identification of nonradiative loss channels" },
        { zh: "电子–声子耦合、热电子弛豫与光激发自旋动力学", en: "Electron–phonon coupling, hot-carrier relaxation, and photoexcited spin dynamics" }
      ],
      tags: ["NAMD", "electron–phonon", "carrier dynamics", "quantum-dot emission"]
    },
    {
      id: "design",
      short: { zh: "先写下想要的发光波长、磁各向异性或催化活性，再回到组分、配体与对称性中去找结构。", en: "State the desired emission wavelength, magnetic anisotropy or activity first, then search composition, ligand and symmetry for a structure that delivers it." },
      idx: "03",
      title: { zh: "功能团簇的逆向设计", en: "Inverse design of functional clusters" },
      sub: { zh: "从目标性质反推结构", en: "From target property back to structure" },
      lead: {
        zh: "传统做法是先合成、再表征、再理解；逆向设计把顺序倒过来——先写下想要的发光波长、磁各向异性或催化活性，再在组分、配体与对称性构成的空间里搜索能够实现它的结构。这需要可靠的性质描述符，也需要足够高效的筛选策略。",
        en: "The conventional route is synthesis, then characterisation, then understanding. Inverse design reverses it: state the desired emission wavelength, magnetic anisotropy or catalytic activity first, then search the space of composition, ligand and symmetry for a structure that delivers it. This requires reliable property descriptors and an efficient screening strategy."
      },
      points: [
        { zh: "以发光波长、磁各向异性势垒、催化活性为目标函数的团簇描述符构建", en: "Descriptor construction targeting emission wavelength, magnetic anisotropy barrier and catalytic activity" },
        { zh: "掺杂元素、配体种类与点群对称性的组合空间搜索与优先级排序", en: "Search and prioritisation over dopant, ligand and point-group symmetry combinations" },
        { zh: "结构—性质关系图谱，以及与实验合作体系的相互印证", en: "Structure–property maps, cross-validated against experimentally realised systems" }
      ],
      tags: ["inverse design", "descriptors", "high-throughput", "symmetry"]
    },
    {
      id: "device",
      short: { zh: "把单个团簇共价锚定在电极之间，用透射谱与 I–V 曲线读出电场、光场与形变如何调控器件。", en: "Anchor one cluster between two electrodes and read out, through transmission and I-V curves, how field, light and strain tune the device." },
      idx: "04",
      title: { zh: "单团簇器件与量子输运", en: "Single-cluster devices & quantum transport" },
      sub: { zh: "把团簇接进电路", en: "Wiring a cluster into a circuit" },
      lead: {
        zh: "把一个团簇共价锚定在两个电极之间，测到的是量子输运，设计的是器件功能。我们结合非平衡格林函数与第一性原理，计算透射谱与 I–V 特性，并考察电场、光场与机械形变如何协同调控电导、自旋态与开关行为。",
        en: "Anchor a single cluster covalently between two electrodes and what you measure is quantum transport; what you design is device function. Combining the non-equilibrium Green's function formalism with first-principles calculations, we compute transmission spectra and I–V characteristics, and examine how electric, optical and mechanical stimuli jointly tune conductance, spin state and switching behaviour."
      },
      points: [
        { zh: "NEGF-DFT 单团簇结输运计算：透射谱、电流–电压特性与门压调控", en: "NEGF-DFT transport in single-cluster junctions: transmission, I–V characteristics, gate control" },
        { zh: "光电导开关、自旋阀与自旋过滤效应的理论设计", en: "Theoretical design of photoconductive switches, spin valves and spin-filtering effects" },
        { zh: "机械形变、静电场与飞秒激光多场调控下的自旋交叉与异构化", en: "Spin crossover and isomerisation under mechanical, electrostatic and femtosecond-laser control" }
      ],
      tags: ["NEGF", "single-molecule junction", "spintronics", "optoelectronic switch"]
    }
  ],

  pipeline: [
    { zh: "结构预测与稳定性", en: "Structure & stability", d: { zh: "全局搜索、AIMD、形成能", en: "Global search, AIMD, formation energy" } },
    { zh: "电子结构与壳层", en: "Electronic structure", d: { zh: "DFT、超原子轨道、TDDFT", en: "DFT, superatomic orbitals, TDDFT" } },
    { zh: "激发态动力学", en: "Excited-state dynamics", d: { zh: "NAMD、电声耦合、自旋动力学", en: "NAMD, e–ph coupling, spin dynamics" } },
    { zh: "量子输运", en: "Quantum transport", d: { zh: "NEGF、透射谱、I–V", en: "NEGF, transmission, I–V" } },
    { zh: "器件功能设计", en: "Device function", d: { zh: "开关比、自旋过滤、门控", en: "On/off ratio, spin filtering, gating" } }
  ],

  /* ---------------- 论文 ---------------- */
  papers: [
    /* 2026 */
    { y: 2026, a: "X. Diao, X. Yu, S. Zhou, J. Zhao, W. Pei", j: "J. Phys. Chem. Lett.", d: "在线发表, 卷页待定", u: "https://doi.org/10.1021/acs.jpclett.6c03570", sel: true, t: "Decoherence Dynamics and Magnetic Tuning of Point-Defect Spin Qubits in Monolayer h-BN" },
    { y: 2026, a: "Y. Song, Y. Zhou, X. Yu*, S. Zhou*, W. Pei*, J. Zhao", j: "Inorg. Chem.", d: "DOI: 10.1021/acs.inorgchem.6c02063", n: "本科生一作" },
    { y: 2026, a: "X. Yu, Q. Gao, Y. Chen, W. Pei*, X. Zhang, Y. Su, J. Zhao", j: "J. Phys. Chem. Lett.", d: "17, 12118–12124", u: "https://doi.org/10.1021/acs.jpclett.6c02587", sel: true, t: "Ultrafast Core–Shell Spin Transfer and Spin-Selective Relaxation in an Endohedral Cage Cluster" },
    { y: 2026, a: "Z. Wang, Z. Huang, W. Pei*, F. Zhao*, T. Liu*", j: "Laser Photonics Rev.", d: "e71759", u: "https://doi.org/10.1002/lpor.71759", sel: true, t: "Emergent Self-Trapped Excitonic Behavior Arising From the Interplay of Size, Solvent, and Dopants in Black Phosphorus Quantum Dots" },
    { y: 2026, a: "X. Yu*, Q. Gao, B. Li, W. Pei*, X. Zhang, Y. Su, J. Zhao", j: "J. Phys. Chem. Lett.", d: "17, 7094" },
    { y: 2026, a: "H. Che, Y. Chen, W. Pei, X. Zhang, X. Yu*, Y. Su, J. Zhao", j: "J. Phys. Chem. Lett.", d: "17, 10456–10463", u: "https://doi.org/10.1021/acs.jpclett.6c02411" },
    { y: 2026, a: "M. Liu, S. Mei, M. A. Khan, W. Pei, F. Lu, L. Min, M. Zhou", j: "Small", d: "e75711", u: "https://doi.org/10.1002/smll.75711" },
    { y: 2026, a: "T. Du, W. Pei*, P. Han, X. Yang, J. Zhao*, S. Zhou*", j: "Mater. Futures", d: "5, 045601", u: "http://iopscience.iop.org/article/10.1088/2752-5724/ae828c" },
    { y: 2026, a: "Y. Zhou, Y. Song, X. Yu*, S. Zhou*, W. Pei*, J. Zhao", j: "J. Am. Chem. Soc.", d: "148, 27688–27696", u: "https://doi.org/10.1021/jacs.6c07842", sel: true, t: "Structure-Induced Spin Switching in Triple-Decker Metal–Ring–Metal Nanoclusters" },
    { y: 2026, a: "X. Yu, B. Li, Q. Gao, J. Sun*, X. Zhang*, W. Pei*, Y. Su, J. Zhao", j: "Phys. Rev. B", d: "114, 185428", u: "https://doi.org/10.1103/61jx-t2ky", sel: true, t: "Ferroelectric polarization switches ultrafast spin dynamics in CrI3/In2Se3 heterostructure" },

    /* 2025 */
    { y: 2025, a: "W. Pei*, P. Han, S. Zhou*, X. Yu*, J. Zhao", j: "J. Am. Chem. Soc.", d: "147, 45832–45839", u: "https://doi.org/10.1021/jacs.5c19434", sel: true, t: "Fully Reversible Photoelectronic Switching Enabled by Delocalized Excitons in a Single Superatom Junction" },
    { y: 2025, a: "J. Yang, J. Zhou, X. Yu, W. Pei*, S. Zhou, J. Zhao", j: "Adv. Funct. Mater.", d: "2507144", u: "https://doi.org/10.1002/adfm.202507144", sel: true, t: "Heteroatomic Doping Induces High-low Spin Isomers in Atomically Precise Au Nanoclusters" },
    { y: 2025, a: "Y. Zhou, J. Zhou, X. Yu, W. Pei*, S. Zhou, J. Zhao", j: "J. Phys. Chem. Lett.", d: "16, 8613–8620" },
    { y: 2025, a: "J. Zhou, J. Yang, X. Yu, Y. Liu, S. Zhou*, J. Zhao, W. Pei*", j: "Appl. Phys. Lett.", d: "126" },
    { y: 2025, a: "J. Zhou, J. Yang, X. Yu, Y. Liu, W. Pei*, S. Zhou, J. Zhao", j: "Appl. Phys. Lett.", d: "127" },
    { y: 2025, a: "X. Yu, W. Pei, W.-w. Xu, Y. Su, J. Zhao", j: "Inorg. Chem.", d: "64, 1561–1568" },
    { y: 2025, a: "X. Yu, Q. Gao, B. Li, W. Pei, Y. Su, X. Zhang, Y. Liu, J. Zhao", j: "J. Phys. Chem. Lett.", d: "16, 6988–6995" },
    { y: 2025, a: "Q. Xie, L. Luo, D. Yan, D. Wu, X. Tang, M. Cai, R. Fan, W. Pei, S. Tian, Y. Tu", j: "Appl. Phys. Lett.", d: "127" },
    { y: 2025, a: "J. Tian, L. Hou, W. Pei, X. Yu", j: "Surf. Interfaces", d: "56, 105691", n: "本科生一作" },
    { y: 2025, a: "Y. Song, J. Yang, Y. Zhou, X. Yu, S. Zhou, J. Zhao, W. Pei", j: "J. Phys. D: Appl. Phys.", d: "58, 385302", n: "本科生一作" },
    { y: 2025, a: "N. Liu, P. Wang, H. Lin, W. Pei*", j: "J. Phys. Chem. A", d: "129, 1616–1622" },
    { y: 2025, a: "W. Huang, W. Zhao, Z. Guo, S. Du, J. Tian, R. Zhang, H. Han, Z. Zhao, W. Pei, R. Shi", j: "RSC Adv.", d: "15, 36084–36092" },
    { y: 2025, a: "T. Du, X. Yang, W. Pei, P. Han, Y. Feng, J. Zhao, S. Zhou", j: "APL Quantum", d: "2" },
    { y: 2025, a: "B. Li, Q. Gao, W. Pei, X. Zhang, Y. Liu, X. Yu, Y. Su, J. Zhao", j: "Phys. Rev. B", d: "112, 205414" },
    { y: 2025, a: "W. Yu, X. Wang, H. Zhu, Q. Xie, L. Zhao, W. Pei, D. Yan, S. Tian, Y. Liu", j: "Inorg. Chem.", d: "2025" },

    /* 2024 */
    { y: 2024, a: "W. Pei*, L. Hou, X. Yu, W. Xia, Z. Wang, Y. Liu, S. Zhou, Y. Tu, J. Zhao", j: "J. Catal.", d: "429, 115232" },
    { y: 2024, a: "W. Pei*, Z. Wang, W. Xia, Z. Huang, P. Wang, Y. Liu, S. Zhou, Y. Tu, J. Zhao", j: "J. Phys. Chem. Lett.", d: "15, 1161–1171" },
    { y: 2024, a: "W. Pei*, L. Hou, Z. Wang, J. Tian, Y. Liu, Y. Tu, J. Zhao, S. Zhou", j: "J. Phys. Chem. Lett.", d: "15, 7708–7715" },
    { y: 2024, a: "W. Pei*, L. Hou, J. Yang, S. Zhou, J. Zhao", j: "Nanoscale", d: "16, 14081–14088" },
    { y: 2024, a: "P. Wang, W. Xia, N. Liu, W. Pei*, S. Zhou, Y. Tu, J. Zhao", j: "J. Chem. Phys.", d: "160" },
    { y: 2024, a: "C. Shang, H. Dong, Y. Zhao, W. Pei, J. Zhao, J. Zhou, S. Zhou", j: "Phys. Rev. B", d: "110, 235428" },
    { y: 2024, a: "B. D. Peter, W. Pei#, G. N. Andrew, S. Zhou, Z. Luo", j: "Nanoscale", d: "16, 8090–8095" },
    { y: 2024, a: "Y. Liu*, Y. Ying, Q. Xie, Z. Gao, X. Shao, M. Zhou, W. Pei, X. Tang, Y. Tu", j: "Inorg. Chem.", d: "63, 16167–16176" },
    { y: 2024, a: "Y. Liu*, Q. Xie, Y. Ying, Z. Gao, X. Shao, W. Xia, M. Zhou, W. Pei, X. Tang, Y. Tu", j: "Chem. Eng. J.", d: "498, 155515" },
    { y: 2024, a: "Y. Liu*, X. Wang, Z. Gao, W. Yu, J. Yang, F. Xu, W. Pei, J. Wang, M. Zhou", j: "Adv. Mater. Interfaces", d: "11, 2400385" },
    { y: 2024, a: "Y. Liu*, X. Shao, Z. Gao, Q. Xie, Y. Ying, X. Zhu, Z. Pan, J. Yang, H. Lin, X. Tang, W. Chen, W. Pei, Y. Tu", j: "Small", d: "20, 2305664" },
    { y: 2024, a: "Z. Gao, X. Shao, Z. Huang, Q. Xie, Y. Ying, H. Lin, J. Wang, X. Tang, W. Chen, W. Pei, Y. Tu, Y. Liu*", j: "Appl. Phys. Lett.", d: "124, 041106" },

    /* 2023 */
    { y: 2023, a: "W. Pei*, W. Xia, X. Yu, L. Hou, P. Wang, Y. Liu, S. Zhou, Y. Tu, J. Zhao", j: "Appl. Surf. Sci.", d: "641, 158509" },
    { y: 2023, a: "W. Pei*, J. She, X. Yu, S. Zhou, J. Zhao", j: "J. Phys. D: Appl. Phys.", d: "56, 445304" },
    { y: 2023, a: "H. Li, W. Pei*, X. Yang, S. Zhou, J. Zhao", j: "Chin. Chem. Lett.", d: "34, 108292" },
    { y: 2023, a: "J. Tian, L. Hou, W. Xia, Z. Wang, Y. Tu, W. Pei*, S. Zhou, J. Zhao", j: "Phys. Chem. Chem. Phys.", d: "25, 28533–28540", n: "本科生一作" },
    { y: 2023, a: "Y. Guo, Y. Zhao, W. Pei, S. Zhou*, J. Zhao", j: "J. Mater. Chem. A", d: "11, 16059–16067" },
    { y: 2023, a: "X. Yu, W. Pei, W.-w. Xu, Y. Zhao, Y. Su, J. Zhao", j: "Inorg. Chem.", d: "62, 20450–20457" },
    { y: 2023, a: "X. Zhu, Z. Pan, T. Xu, X. Shao, Z. Gao, Q. Xie, Y. Ying, W. Pei, H. Lin, J. Wang, X. Tang, W. Chen, Y. Liu*", j: "Inorg. Chem.", d: "62, 9190–9198" },
    { y: 2023, a: "L. Zhao, W. Luo, Z. Huang, Z. Yan, H. Jia, W. Pei, Y. Tu*", j: "Appl. Surf. Sci.", d: "613, 155912" },
    { y: 2023, a: "Y. Liu*, X. Shao, Z. Gao, X. Zhu, Z. Pan, Y. Ying, J. Yang, W. Pei, J. Wang", j: "J. Lumin.", d: "257, 119693" },

    /* 2022 */
    { y: 2022, a: "W. Pei, P. Wang, S. Zhou*, J. Zhao", j: "J. Phys. Chem. Lett.", d: "13, 2523–2532" },
    { y: 2022, a: "J. She, W. Pei, S. Zhou*, J. Zhao", j: "J. Phys. Chem. Lett.", d: "13, 5873–5880" },
    { y: 2022, a: "X. Zhang, Z. Li, W. Pei, G. Li, W. Liu, P. Du, Z. Wang, Z. Qin, H. Qi, X. Liu, S. Zhou*, J. Zhao, B. Yang*, W. Shen", j: "ACS Catal.", d: "12, 3634–3643" },

    /* 2021 */
    { y: 2021, a: "D. Yang#, W. Pei#, Y. Zhang, W. Hu, X. Cai, Y. Sun, S. Li, X. Cheng, S. Zhou*, J. Zhao, Y. Zhu*, W. Ding, X. Liu", j: "Nano Res.", d: "14, 807–813" },
    { y: 2021, a: "P. Su#, W. Pei#, X. Wang, Y. Ma, Q. Jiang, J. Liang, S. Zhou*, J. Zhao, J. Liu*, G. Q. Lu", j: "Angew. Chem. Int. Ed.", d: "60, 16044–16050" },
    { y: 2021, a: "S. Zhou, X. Yang, W. Pei, Z. Jiang, J. Zhao*", j: "J. Phys. Energy", d: "3, 012002" },
    { y: 2021, a: "S. Zhou, W. Pei, Y. Zhao, X. Yang, N. Liu, J. Zhao*", j: "npj Comput. Mater.", d: "7, 186" },
    { y: 2021, a: "H. Liu, W.-H. Lai, Y. Liang, X. Liang, Z.-C. Yan, H.-L. Yang, Y.-J. Lei, P. Wei, S. Zhou, Q.-F. Gu, S.-L. Chou*, H. K. Liu, S. X. Dou, Y.-X. Wang", j: "J. Mater. Chem. A", d: "9, 566–574" },

    /* 2020 */
    { y: 2020, a: "W. Pei, S. Zhou*, J. Zhao, X. Xu, Y. Du, S. X. Dou", j: "Nano Energy", d: "76, 105049" },
    { y: 2020, a: "W. Pei, S. Zhou*, Y. Bai", j: "J. Cluster Sci.", d: "31, 627–635" },
    { y: 2020, a: "D. Yang#, W. Pei#, S. Zhou*, J. Zhao, W. Ding, Y. Zhu*", j: "Angew. Chem. Int. Ed.", d: "59, 1919–1924" },
    { y: 2020, a: "L. Xiu#, W. Pei#, S. Zhou#, Z. Wang*, P. Yang, J. Zhao, J. Qiu*", j: "Adv. Funct. Mater.", d: "30, 1910028" },
    { y: 2020, a: "Y. Sun#, W. Pei#, M. Xie, S. Xu, S. Zhou*, J. Zhao, K. Xiao, Y. Zhu*", j: "Chem. Sci.", d: "11, 2440–2447" },
    { y: 2020, a: "H. Liu, W. Pei, W.-H. Lai, Z. Yan, H. Yang, Y. Lei, Y.-X. Wang, Q. Gu, S. Zhou, S. Chou*, H. K. Liu, S. X. Dou", j: "ACS Nano", d: "14, 7259–7268" },
    { y: 2020, a: "Z. Kou, W. Zang, W. Pei, L. Zheng, S. Zhou, S. Zhang, L. Zhang, J. Wang", j: "J. Mater. Chem. A", d: "8, 3071–3082" },

    /* 2019 */
    { y: 2019, a: "M. Yu#, S. Zhou#, Z. Wang, W. Pei, X. Liu, C. Liu, C. Yan, X. Meng, S. Wang, J. Zhao, J. Qiu", j: "Adv. Funct. Mater.", d: "29, 1905986" },
    { y: 2019, a: "W. Ye#, W. Pei#, S. Zhou, H. Huang, Q. Li, J. Zhao, R. Lu*, Y. Ge, S. Zhang", j: "J. Mater. Chem. A", d: "7, 10363–10371" },
    { y: 2019, a: "Y. Li#, W. Pei#, J. He, K. Liu, W. Qi, X. Gao, S. Zhou*, H. Xie, K. Yin, Y. Gao, J. He, J. Zhao, J. Hu, T.-S. Chan, Z. Li, G. Zhang, M. Liu*", j: "ACS Catal.", d: "9, 10870–10875" },
    { y: 2019, a: "X. Wu, S. Zhou*, Z. Wang, J. Liu, W. Pei, P. Yang, J. Zhao, J. Qiu", j: "Adv. Energy Mater.", d: "9, 1901333" },
    { y: 2019, a: "S. Zhou, X. Yang, W. Pei, J. Zhao*, A. Du", j: "J. Phys. Chem. C", d: "123, 9973–9980" },
    { y: 2019, a: "S. Zhou, W. Pei, J. Zhao*, A. Du*", j: "Nanoscale", d: "11, 7734–7743" },
    { y: 2019, a: "S. Zhou, W. Pei, Q. Du, J. Zhao*", j: "Phys. Chem. Chem. Phys.", d: "21, 10587–10593" },

    /* 2018 */
    { y: 2018, a: "W. Pei, S. Zhou*, Y. Bai, J. Zhao", j: "Carbon", d: "133, 260–266" },
    { y: 2018, a: "S. Zhou, X. Yang, W. Pei, N. Liu, J. Zhao*", j: "Nanoscale", d: "10, 10876–10883" }
  ],

  /* ---------------- 科研项目 ---------------- */
  projects: [
    {
      kind: { zh: "国家自然科学基金 · 面上项目", en: "NSFC · General Program" },
      amount: "54", unit: { zh: "万元", en: "×10⁴ CNY" },
      period: "2027.01 – 2030.12",
      role: { zh: "主持", en: "PI" },
      title: {
        zh: "光控「超原子」团簇的异构化动态机制及其超快单团簇器件构筑的理论研究",
        en: "Theoretical study of photo-controlled isomerisation dynamics in superatomic clusters and the construction of ultrafast single-cluster devices"
      }
    },
    {
      kind: { zh: "国家自然科学基金 · 青年项目", en: "NSFC · Young Scientists Fund" },
      amount: "30", unit: { zh: "万元", en: "×10⁴ CNY" },
      period: "2024.01 – 2026.12",
      role: { zh: "主持", en: "PI" },
      title: {
        zh: "基于配体保护金纳米核壳团簇的单分子光电子器件理论研究和设计",
        en: "Theoretical study and design of single-molecule optoelectronic devices based on ligand-protected gold core–shell clusters"
      }
    },
    {
      kind: { zh: "江苏省自然科学基金 · 青年项目", en: "Jiangsu Provincial NSF · Young Scientists" },
      amount: "20", unit: { zh: "万元", en: "×10⁴ CNY" },
      period: "2023.09 – 2026.08",
      role: { zh: "主持", en: "PI" },
      title: {
        zh: "核壳电子耦合优化原子精确的金纳米团簇发光及电输运特性的研究",
        en: "Optimising luminescence and charge transport of atomically precise gold nanoclusters via core–shell electronic coupling"
      }
    },
    {
      kind: { zh: "江苏省教育厅 · 面上项目", en: "Jiangsu Provincial Department of Education · General Program" },
      amount: "3", unit: { zh: "万元", en: "×10⁴ CNY" },
      period: "2023.07 – 2025.07",
      role: { zh: "主持", en: "PI" },
      title: {
        zh: "配体金纳米团簇精准设计单分子器件的理论研究",
        en: "Theoretical study on the precise design of single-molecule devices from ligand-protected gold nanoclusters"
      }
    },
    {
      kind: { zh: "国家超级计算天津中心 · 开放课题", en: "National Supercomputer Center in Tianjin · Open Project" },
      amount: "3", unit: { zh: "万元", en: "×10⁴ CNY" },
      period: "2024.01 – 2024.12",
      role: { zh: "主持", en: "PI" },
      title: {
        zh: "面向单团簇器件模拟的大规模第一性原理计算",
        en: "Large-scale first-principles simulation of single-cluster devices"
      }
    }
  ],

  /* ---------------- 荣誉与学术服务 ---------------- */
  honors: [
    { t: "2026", zh: "扬州大学「科技先锋」", en: "Technology Pioneer, Yangzhou University" },
    { t: "2026", zh: "博士生导师（破格遴选）", en: "Ph.D. supervisor (early appointment)" },
    { t: "2024", zh: "扬州大学校「青蓝工程」优秀青年骨干教师", en: "Outstanding Young Faculty, \"Qinglan Project\", Yangzhou University" },
    { t: "2023", zh: "扬州市「绿杨金凤」人才计划", en: "\"Lüyang Jinfeng\" Talent Program, Yangzhou City" }
  ],

  service: {
    roles: [
      { zh: "国家自然科学基金委 通讯评审专家", en: "Reviewer, National Natural Science Foundation of China" },
      { zh: "全国本科毕业论文（设计）抽检评审专家库 专家", en: "Expert, National Review Panel for Undergraduate Theses" },
      { zh: "《Carbon Neutralization》青年编委（中科院 1 区，Top）", en: "Young Editorial Board, Carbon Neutralization (CAS Tier 1, Top)" },
      { zh: "《Journal of Materials Informatics》青年编委（中科院 2 区）", en: "Young Editorial Board, Journal of Materials Informatics (CAS Tier 2)" },
      { zh: "《Frontiers in Chemistry》客座编辑（中科院 2 区）", en: "Guest Editor, Frontiers in Chemistry (CAS Tier 2)" },
      { zh: "《Nanomaterials》客座编辑（中科院 3 区）", en: "Guest Editor, Nanomaterials (CAS Tier 3)" }
    ],
    review: "ACS Catalysis · Applied Physics Letters · J. Phys. Chem. Lett. · Applied Energy · Materials Today Chemistry"
  },

  /* ---------------- 成员 ---------------- */
  members: [
    {
      key: "grad",
      title: { zh: "在读研究生", en: "Current graduate students" },
      note: { zh: "2025–2026 级 · 依据学院学籍信息", en: "2025–2026 cohorts · per university enrolment records" },
      people: [
        {
          zh: "周羽", en: "Yu Zhou", role: { zh: "硕士研究生 · 物理学", en: "M.Sc. student · Physics" },
          notes: [
            { zh: "2025、2026 年研究生国家奖学金（连续两年）", en: "2025 and 2026 National Scholarship for Graduate Students" },
            { zh: "2026 年扬州大学「学业先锋」", en: "2026 Academic Pioneer, Yangzhou University" },
            { zh: "JACS (2026) 第一作者：三层金属–环–金属团簇的结构诱导自旋翻转", en: "First author, JACS (2026): structure-induced spin switching in triple-decker clusters" }
          ]
        },
        {
          zh: "庞芳", en: "Fang Pang", role: { zh: "2025 级硕士", en: "M.Sc. 2025" },
          notes: [
            { zh: "物理学 · 凝聚态物理 · 全日制学术型硕士", en: "Condensed matter physics · full-time M.Sc. by research" },
            { zh: "2026 年 5 月扬州大学「优秀共青团员」", en: "Outstanding Communist Youth League Member, Yangzhou University, May 2026" },
            { zh: "2026 年 6 月第二届「羽」林争锋羽毛球团体赛三等奖（成员）", en: "Third Prize, 2nd badminton team competition (member), June 2026" },
            { zh: "2025 年 12 月第十一届学生羽毛球比赛混合团体第四名（成员）", en: "Fourth place, mixed team, 11th Student Badminton Competition (member), December 2025" }
          ]
        },
        {
          zh: "毛永强", en: "Yongqiang Mao", role: { zh: "2025 级硕士", en: "M.Sc. 2025" },
          notes: [{ zh: "电子信息 · 全日制专业学位硕士", en: "Electronic Information · professional M.Sc." }]
        },
        {
          zh: "刁欣皓", en: "Xinhao Diao", role: { zh: "2025 级硕士", en: "M.Sc. 2025" },
          notes: [
            { zh: "电子信息 · 全日制专业学位硕士", en: "Electronic Information · professional M.Sc." },
            { zh: "J. Phys. Chem. Lett. (2026) 第一作者：单层 h-BN 点缺陷自旋量子比特的退相干与磁场调控", en: "First author, J. Phys. Chem. Lett. (2026): decoherence and magnetic tuning of point-defect spin qubits in monolayer h-BN" }
          ]
        },
        {
          zh: "鲍一凡", en: "Yifan Bao", role: { zh: "2026 级硕士", en: "M.Sc. 2026" },
          notes: [{ zh: "电子信息 · 全日制专业学位硕士", en: "Electronic Information · professional M.Sc." }]
        },
        {
          zh: "杜昕蒙", en: "Xinmeng Du", role: { zh: "2026 级硕士", en: "M.Sc. 2026" },
          notes: [{ zh: "物理学 · 凝聚态物理 · 全日制学术型硕士", en: "Condensed matter physics · full-time M.Sc. by research" }]
        },
        {
          zh: "余圣泽", en: "Shengze Yu", role: { zh: "2026 级硕士", en: "M.Sc. 2026" },
          notes: [{ zh: "物理学 · 凝聚态物理 · 全日制学术型硕士", en: "Condensed matter physics · full-time M.Sc. by research" }]
        },
        {
          zh: "杨夏硕", en: "Xiangshuo Yang", role: { zh: "2026 级硕士", en: "M.Sc. 2026" },
          notes: [{ zh: "物理学 · 凝聚态物理 · 全日制学术型硕士", en: "Condensed matter physics · full-time M.Sc. by research" }]
        },
        {
          zh: "胡可", en: "Ke Hu", role: { zh: "2026 级硕士", en: "M.Sc. 2026" },
          notes: [{ zh: "物理学 · 凝聚态物理 · 全日制学术型硕士", en: "Condensed matter physics · full-time M.Sc. by research" }]
        }
      ]
    },
    {
      key: "alumni",
      title: { zh: "已毕业研究生", en: "Alumni" },
      note: { zh: "2024–2026 届", en: "Classes of 2024–2026" },
      people: [
        {
          zh: "杨晶", en: "Jing Yang", role: { zh: "2026 届硕士", en: "M.Sc. 2026" },
          notes: [
            { zh: "2024 年一等学业奖学金；2025 年研究生国家奖学金", en: "2024 First-class Academic Scholarship; 2025 National Scholarship" },
            { zh: "AFM (2025) 第一作者：异质原子掺杂诱导 Au 团簇高–低自旋异构", en: "First author, AFM (2025): heteroatom doping induced high–low spin isomers" }
          ],
          to: { zh: "华南师范大学 攻读博士", en: "Ph.D. at South China Normal University" }
        },
        {
          zh: "周吉祥", en: "Jixiang Zhou", role: { zh: "2026 届硕士", en: "M.Sc. 2026" },
          notes: [
            { zh: "2024 年一等学业奖学金；2025 年研究生国家奖学金", en: "2024 First-class Academic Scholarship; 2025 National Scholarship" },
            { zh: "Appl. Phys. Lett. (2025) 第一作者（两篇）", en: "First author of two papers in Appl. Phys. Lett. (2025)" }
          ],
          to: { zh: "事业单位就业", en: "Public institution" }
        },
        {
          zh: "侯蕾", en: "Lei Hou", role: { zh: "2024 届硕士", en: "M.Sc. 2024" },
          notes: [
            { zh: "2024 年研究生国家奖学金、特等学业奖学金", en: "2024 National Scholarship; Presidential Academic Scholarship" },
            { zh: "J. Catal. / J. Phys. Chem. Lett. / Nanoscale 共同作者", en: "Co-author in J. Catal., J. Phys. Chem. Lett., Nanoscale" }
          ],
          to: { zh: "就业", en: "Industry" }
        },
        {
          zh: "王梓", en: "Zi Wang", role: { zh: "2024 届硕士", en: "M.Sc. 2024" },
          notes: [{ zh: "2024 年研究生特等学业奖学金", en: "2024 Presidential Academic Scholarship" }],
          to: { zh: "中山大学 攻读博士", en: "Ph.D. at Sun Yat-sen University" }
        },
        {
          zh: "张文雅", en: "Wenya Zhang", role: { zh: "2024 届硕士", en: "M.Sc. 2024" },
          notes: [{ zh: "2024 年扬州大学优秀毕业生", en: "2024 Outstanding Graduate, Yangzhou University" }],
          to: { zh: "就业", en: "Industry" }
        },
        {
          zh: "夏伟智", en: "Weizhi Xia", role: { zh: "2024 届硕士", en: "M.Sc. 2024" },
          notes: [{ zh: "J. Phys. Chem. Lett. / Appl. Surf. Sci. 共同作者", en: "Co-author in J. Phys. Chem. Lett. and Appl. Surf. Sci." }],
          to: { zh: "就业", en: "Industry" }
        }
      ]
    },
    {
      key: "undergrad",
      title: { zh: "本科生", en: "Undergraduate researchers" },
      note: { zh: "科研训练与毕业论文", en: "Research training & theses" },
      people: [
        {
          zh: "田佳琪", en: "Jiaqi Tian", role: { zh: "本科生", en: "Undergraduate" },
          notes: [
            { zh: "2024 年本科生国家奖学金、扬州大学一等校长奖学金", en: "2024 National Scholarship; First-class Presidential Scholarship" },
            { zh: "第 18 届「挑战杯」主体赛国家特等奖（成员）", en: "National Grand Prize, 18th \"Challenge Cup\" (team member)" },
            { zh: "Surf. Interfaces / PCCP 第一作者", en: "First author, Surf. Interfaces and PCCP" }
          ],
          to: { zh: "推免南京大学 直博", en: "Direct Ph.D. at Nanjing University" }
        },
        {
          zh: "樊琦琦", en: "Qiqi Fan", role: { zh: "本科生", en: "Undergraduate" },
          notes: [
            { zh: "2023、2024 年国家励志奖学金", en: "2023 and 2024 National Inspirational Scholarship" },
            { zh: "扬州大学第十二届「挑战杯」一等奖", en: "First Prize, 12th \"Challenge Cup\", Yangzhou University" }
          ],
          to: { zh: "厦门大学 读研", en: "M.Sc. at Xiamen University" }
        },
        {
          zh: "陈莘", en: "Shen Chen", role: { zh: "本科生", en: "Undergraduate" },
          notes: [
            { zh: "2023 年校三好学生、二等校长奖学金", en: "2023 Merit Student; Second-class Presidential Scholarship" },
            { zh: "全国大学生高数竞赛三等奖、江苏省高数竞赛三等奖", en: "National and Jiangsu provincial mathematics competition awards" }
          ],
          to: { zh: "事业单位就业", en: "Public institution" }
        },
        {
          zh: "宋颖", en: "Ying Song", role: { zh: "本科生", en: "Undergraduate" },
          notes: [
            { zh: "第 21 届江苏省高校物理实验科技作品竞赛三等奖", en: "Third Prize, 21st Jiangsu Physics Experimental Competition" },
            { zh: "JACS (2026) / J. Phys. D 共同作者", en: "Co-author, JACS (2026) and J. Phys. D" }
          ],
          to: { zh: "推免复旦大学 攻读研究生", en: "Recommended for graduate study at Fudan University" }
        }
      ]
    }
  ],

  /* ---------------- 新闻动态 ---------------- */
  news: [
    {
      "date": "2026-12-03",
      "type": "group",
      "pl": "web",
      "src": {
        "zh": "中共扬州大学委员会办公室 · 校党办〔2026〕27号",
        "en": "Office of the CPC Yangzhou University Committee, Document No. 27 [2026]"
      },
      "t": {
        "zh": "2026 年度扬州大学「校园先锋」表彰：裴玮获「科技先锋」、周羽获「学业先锋」",
        "en": "2026 Yangzhou University Campus Pioneers: Wei Pei as Technology Pioneer, Yu Zhou as Academic Pioneer"
      },
      "d": {
        "zh": "校党办〔2026〕27 号文件（2026 年 12 月 3 日）决定授予裴玮等 10 名同志「科技先锋」称号；附件名单中裴玮为物理科学与技术学院（集成电路学院）教师，周羽为同院「学业先锋」。文件由校党委办公室、校长办公室印发。",
        "en": "Document No. 27 [2026], dated 3 December 2026, confers the title Technology Pioneer on Wei Pei and nine others. The attached list identifies Wei Pei as a faculty member of the School of Physical Science and Technology (Integrated Circuit Science and Engineering) and Yu Zhou of the same school as an Academic Pioneer."
      },
      "u": ""
    },
    {
      "date": "2026-12-01",
      "type": "group",
      "pl": "wechat",
      "src": {
        "zh": "YZU研途有理（微信公众号）",
        "en": "YZU Yan Tu You Li (WeChat)"
      },
      "t": {
        "zh": "科学也偶像｜周羽：在团簇里「拨动」自旋的见证者",
        "en": "Science Idol | Zhou Yu: watching spin being switched inside clusters"
      },
      "d": {
        "zh": "扬州大学物理科学与技术学院研究生会「YZU研途有理」人物报道，介绍 2024 级硕士研究生周羽（师从裴玮副教授）。文中回顾其以第一作者发表的 JACS 2026, 148(26): 27688–27696（三层金属–环–金属团簇结构诱导自旋翻转，DOI: 10.1021/jacs.6c07842）与 JPCL 2025, 16(33): 8613–8620（M@Au₁₂ 配体依赖自旋轨道耦合），并介绍其在内嵌富勒烯与单分子偶极开关中的合作贡献。推送时间由公众号正文直接读取，为 2026 年 12 月 1 日 18:17。",
        "en": "A profile published by the graduate student union of the School of Physical Science and Technology at Yangzhou University, introducing Zhou Yu, a 2024 master's student supervised by Associate Professor Wei Pei. It reviews his first-author JACS 2026, 148(26): 27688-27696 on structure-induced spin switching in triple-decker metal-ring-metal nanoclusters (DOI: 10.1021/jacs.6c07842) and JPCL 2025, 16(33): 8613-8620 on ligand-dependent spin-orbit coupling in M@Au12, together with collaborative work on endohedral fullerenes and single-molecule dipole switching. The push time was read directly from the article page as 1 December 2026, 18:17."
      },
      "u": "https://mp.weixin.qq.com/s/XTMFXN5wcpsYwcwPVubBAg"
    },
    {
      "date": "2026-09-08",
      "type": "group",
      "pl": "wechat",
      "src": {
        "zh": "扬州大学物理科学与技术学院（微信公众号）",
        "en": "School of Physical Science and Technology, Yangzhou University (WeChat)"
      },
      "t": {
        "zh": "我院举办2026级研究生开学典礼暨新生入学教育第一课",
        "en": "School holds 2026 graduate orientation and first research-integrity lecture"
      },
      "d": {
        "zh": "学院公众号报道 9 月 6 日举行的 2026 级研究生开学典礼。裴玮副教授作为教师代表发言，结合科研经历勉励新生主动自觉、练好基本功、正视科研失败、严守学术底线，并加强与导师和师兄师姐交流。推送时间由公众号正文直接读取，为 2026 年 9 月 8 日 22:25。",
        "en": "The school's WeChat account reports the 2026 graduate orientation held on 6 September. Associate Professor Wei Pei spoke as a faculty representative, urging students to take initiative, build a solid foundation, accept research setbacks, uphold academic integrity and communicate with supervisors and senior students. The push time was read directly from the article page as 8 September 2026, 22:25."
      },
      "u": "https://mp.weixin.qq.com/s/a009ETYcGtFn1lvUfb5rSw"
    },
    {
      "date": "2026-01-07",
      "type": "talk",
      "pl": "wechat",
      "src": {
        "zh": "扬州大学物理科学与技术学院（微信公众号）",
        "en": "School of Physical Science and Technology, Yangzhou University (WeChat)"
      },
      "t": {
        "zh": "薪火传精神，科技报家国｜姚建铨院士扬大开讲！",
        "en": "Academician Yao Jianquan lectures at Yangzhou University on scientific spirit"
      },
      "d": {
        "zh": "学院公众号报道 1 月 6 日科学家精神百场讲坛走进扬州大学，中国科学院院士姚建铨作主题宣讲。深度对话环节中，院长涂育松介绍学院学科布局，裴玮副教授与况小梅老师作为教师代表结合科研经历分享感悟。推送时间由公众号正文直接读取，为 2026 年 1 月 7 日 17:54。",
        "en": "The school's WeChat account reports the 6 January lecture by Academician Yao Jianquan of the Chinese Academy of Sciences at Yangzhou University. In the dialogue session, Dean Tu Yusong introduced the school's disciplines, and Associate Professor Wei Pei and Kuang Xiaomei shared research experiences as faculty representatives. The push time was read directly from the article page as 7 January 2026, 17:54."
      },
      "u": "https://mp.weixin.qq.com/s/mUJ4IF721iXaxJ3lGse7XQ"
    },
    {
      "date": "2026-12-07",
      "type": "group",
      "pl": "web",
      "src": {
        "zh": "J. Phys. Chem. Lett.（ACS 在线发表）",
        "en": "J. Phys. Chem. Lett. (ACS online)"
      },
      "t": {
        "zh": "JPCL 在线发表：单层 h-BN 点缺陷自旋量子比特的退相干与磁场调控",
        "en": "JPCL online: decoherence and magnetic tuning of point-defect spin qubits in monolayer h-BN"
      },
      "d": {
        "zh": "Xinhao Diao、Xueke Yu、Si Zhou、Jijun Zhao 与裴玮合作，用统一第一性原理流程筛选单层六方氮化硼中 18 种本征、碳/氧相关及空位复合缺陷，计算形成能、电荷转变能级、EPR 参数与退相干时间；0–50 mT 磁场对三重态 1/e 退相干时间的调控强于 ±1% 双轴应变。论文于 2026 年 12 月 7 日在线发表于 J. Phys. Chem. Lett.，DOI: 10.1021/acs.jpclett.6c03570。截至本次检索未见可核实的公众号推送日期，故按期刊在线发表日标注。",
        "en": "Xinhao Diao, Xueke Yu, Si Zhou, Jijun Zhao and Wei Pei screen 18 native, carbon-, oxygen- and vacancy-complex defects in monolayer h-BN with a unified first-principles workflow, reporting formation energies, charge-transition levels, EPR parameters and coherence times. Magnetic fields up to 50 mT shift the 1/e decoherence times more strongly than +/-1% biaxial strain. Published online in J. Phys. Chem. Lett. on 7 December 2026, DOI: 10.1021/acs.jpclett.6c03570. No verifiable WeChat push date was found; the journal online date is used."
      },
      "u": "https://doi.org/10.1021/acs.jpclett.6c03570"
    },
    {
      "date": "2025-04-21",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "科技日报 · 数字报 2 版",
        "en": "Science and Technology Daily, p.2"
      },
      "t": {
        "zh": "科技日报 2 版：安全高效的液态储氢新方案提出",
        "en": "ST Daily print edition: a safe and efficient liquid hydrogen storage scheme"
      },
      "d": {
        "zh": "《科技日报》2025 年 4 月 21 日 2 版纸媒原文，记者张晔、通讯员王一凡与华如楠。报道原子团簇促进甲酸液态储氢方案，以及田佳琪、宋颖等 8 名本科生团队研制的设备（稳定性提高 50%、产氢量提升 56%）。",
        "en": "The print report of 21 April 2025 by Zhang Ye, Wang Yifan and Hua Runan on atomic-cluster-promoted formic-acid hydrogen storage and the undergraduate team's prototype with 50% higher stability and 56% higher hydrogen output."
      },
      "u": "https://app.kjrb.com.cn/app/template/displayTemplate/news/newsDetail/149242.html?isDigital=true&isShare=true"
    },
    {
      "date": "2025-04-21",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "扬州大学官网 · 转载科技日报",
        "en": "Yangzhou University (ST Daily reprint)"
      },
      "t": {
        "zh": "学校官网转载：【科技日报】安全高效的液态储氢新方案提出",
        "en": "University news reprints the ST Daily liquid hydrogen storage report"
      },
      "d": {
        "zh": "学校官网全文转载《科技日报》报道，并附数字报原文链接。文中说明甲酸含氢量 4.4 wt%、释氢温和可逆，以及全球每年因储氢泄漏造成超 20 亿美元损失的背景。",
        "en": "The university news portal reprints the full ST Daily story with a link to the digital edition, noting formic acid's 4.4 wt% hydrogen content and the USD 2 billion annual loss from storage leakage."
      },
      "u": "https://www.yzu.edu.cn/info/1124/122376.htm"
    },
    {
      "date": "2025-04-21",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "人民网 · 财经频道",
        "en": "People's Daily Online"
      },
      "t": {
        "zh": "人民网转载：安全高效的液态储氢新方案提出",
        "en": "People's Daily Online: a safe and efficient liquid hydrogen storage scheme"
      },
      "d": {
        "zh": "人民网财经频道转载《科技日报》扬州 4 月 20 日电，详述高压气态储氢的泄漏爆炸风险、固态储氢的动力学瓶颈，以及「激光脉冲诱导原子团簇动态催化」策略。",
        "en": "People's Daily Online reprints the ST Daily dispatch, covering the explosion risk of compressed hydrogen, the kinetic limits of solid hydrides, and the laser-pulse-induced cluster dynamic catalysis strategy."
      },
      "u": "https://finance.people.com.cn/BIG5/n1/2025/0421/c1004-40464531.html"
    },
    {
      "date": "2025-04-21",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "环球网 · 转载科技日报",
        "en": "Huanqiu / Global Times (ST Daily reprint)"
      },
      "t": {
        "zh": "环球网转载：原子团簇促进甲酸液态储氢新思路",
        "en": "Huanqiu: atomic clusters open a route to formic-acid hydrogen storage"
      },
      "d": {
        "zh": "环球网 4 月 21 日 08:57 转载，来源标注科技日报，完整保留记者署名与成果数据（2 项发明专利受理、1 项软著、4 篇论文、产学研合作）。",
        "en": "Posted 08:57 on 21 April with full ST Daily attribution, retaining the details of two patent applications, one software copyright, four papers and industry collaboration."
      },
      "u": "https://www.huanqiu.com/article/4MMZwnxngaK"
    },
    {
      "date": "2025-04-21",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "北极星氢能网",
        "en": "Polaris Hydrogen Energy Network"
      },
      "t": {
        "zh": "北极星氢能网：扬州大学科研团队提出液态储氢新方案",
        "en": "Polaris Hydrogen: YZU team proposes a liquid hydrogen storage scheme"
      },
      "d": {
        "zh": "行业媒体从氢能产业角度转载，补充学院学科与科研平台介绍（物理学国家级一流本科专业建设点、江苏省重点学科等）。",
        "en": "Trade-media coverage framed for the hydrogen industry, adding context on the school's disciplines and research platforms."
      },
      "u": "https://news.bjx.com.cn/html/20250421/1437883.shtml"
    },
    {
      "date": "2025-04-30",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "北极星电力新闻网",
        "en": "Polaris Electric Power News"
      },
      "t": {
        "zh": "北极星电力网：扬州大学提出安全高效的液态储氢新方案",
        "en": "Polaris Electric Power: YZU proposes safe liquid hydrogen storage"
      },
      "d": {
        "zh": "4 月 30 日行业媒体二次报道，重点介绍设备稳定性提高 50%、产氢量提升 56% 及与扬州氢蓝科技等企业的产学研合作。",
        "en": "A later trade-media follow-up highlighting the 50% stability gain, 56% hydrogen-output increase and industry partnerships."
      },
      "u": "https://news.bjx.com.cn/html/20250430/1439629.shtml"
    },
    {
      "date": "2025-04-22",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "搜狐网 · 科技频道",
        "en": "Sohu Science & Technology"
      },
      "t": {
        "zh": "搜狐：液态储氢新突破，扬州大学提出安全高效方案",
        "en": "Sohu: a breakthrough in safe liquid hydrogen storage at YZU"
      },
      "d": {
        "zh": "门户平台以科普笔法改写报道，补充氢能产业背景与储氢技术「卡脖子」难题的说明，面向大众读者解读原子团簇动态催化策略。",
        "en": "A popular-science rewrite for general readers, adding industry background and explaining the cluster dynamic catalysis strategy in accessible terms."
      },
      "u": "https://www.sohu.com/a/887292555_121956424"
    },
    {
      "date": "2025-04-21",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "微信公众号 · 科技日报转载",
        "en": "WeChat account (ST Daily reprint)"
      },
      "t": {
        "zh": "微信公众号转载：扬州大学团队提出安全高效液态储氢新方案",
        "en": "WeChat reprint: YZU team's liquid hydrogen storage scheme"
      },
      "d": {
        "zh": "微信公众号平台同步转载《科技日报》通稿，标注来源科技日报扬州 4 月 20 日电及记者张晔、通讯员王一凡与华如楠。",
        "en": "A WeChat reprint of the ST Daily dispatch with full source and reporter attribution."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzkyNDc0NTc2OA==&mid=2247486299&idx=1&sn=04a30d6781e65f631fd69f735eadd875"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "X-MOL 学术平台",
        "en": "X-MOL"
      },
      "t": {
        "zh": "X-MOL：大湾区大学 / 中山大学 LPR 首次揭示自陷激子",
        "en": "X-MOL: LPR reveals self-trapped excitons in BPQDs"
      },
      "d": {
        "zh": "X-MOL 资讯栏目转载论文解读，列出尺寸、溶剂、掺杂三个调控变量，附完整论文信息与基金支持（含江苏省自然科学基金 BK20230555）。",
        "en": "X-MOL's research-news column reprints the paper walkthrough with full bibliographic details and funding information, including NSFC and Jiangsu grants."
      },
      "u": "https://m.x-mol.com/news/958611"
    },
    {
      "date": "2026-09-04",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "材料科学与工程（微信公众号）",
        "en": "Materials Science and Engineering (WeChat)"
      },
      "t": {
        "zh": "材料科学与工程公众号：LPR 自陷激子工作全文解读",
        "en": "MSE WeChat: full walkthrough of the LPR STE study"
      },
      "d": {
        "zh": "公众号首发长文，以八个分节系统解读 ωB97X-D* 泛函三重验证、尺寸主开关、溶剂介电屏蔽、边缘掺杂浓度双重性、深 STE 鲁棒性及 As/Sb/Bi 普适性，并附完整论文信息表。",
        "en": "The original long-form WeChat article: eight sections covering functional validation, size as master switch, solvent screening, concentration-dependent doping, robustness of deep STEs and extension to As/Sb/Bi."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzA4NDk3ODEwNQ==&mid=2698912295&idx=2&sn=33085f5dc9ae1e9a3390c03b3cf74dc3"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "翼享学术（微信公众号）",
        "en": "Yi Xiang Academic (WeChat)"
      },
      "t": {
        "zh": "翼享学术：黑磷量子点自陷激子的四个关键问题",
        "en": "Yi Xiang Academic: four key questions on STEs in BPQDs"
      },
      "d": {
        "zh": "以「四个科学问题」为线索重述 LPR 工作，逐图说明量子限域、溶剂介电环境、掺杂浓度双向调控与 VA 族普适性，并整理结论与展望。",
        "en": "A question-driven retelling of the LPR paper with figure-by-figure notes on quantum confinement, solvent effects, dual-role doping and transferability across group-VA puckered quantum dots."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzI4NDkwMjEwNA==&mid=2247568253&idx=1&sn=03f9004871e15a73d55e267a4d01f528"
    },
    {
      "date": "2026-08-10",
      "type": "talk",
      "pl": "web",
      "src": {
        "zh": "兰州理工大学理学院",
        "en": "School of Science, Lanzhou Univ. of Technology"
      },
      "t": {
        "zh": "兰州理工大学理学院：扬州大学裴玮副教授来校进行学术交流",
        "en": "LUT School of Science: Wei Pei visits for academic exchange"
      },
      "d": {
        "zh": "理学院官网另行发布的交流通稿，附裴玮学术简介：以第一/通讯作者发表纯理论工作 40 余篇，累计他引超 3100 次、h 因子 25，3 篇 ESI 高被引、1 篇热点论文。",
        "en": "A separate official notice with an academic profile: over 40 first/corresponding-author theory papers, 3,100+ citations, h-index 25, three ESI highly cited papers and one hot paper."
      },
      "u": "https://lixue.lut.edu.cn/info/1212/8071.htm"
    },
    {
      "date": "2026-08-27",
      "type": "group",
      "pl": "wechat",
      "src": {
        "zh": "扬州大学物理科学与技术学院（微信公众号）",
        "en": "School of Physics, YZU (WeChat)"
      },
      "t": {
        "zh": "学院喜报：裴玮获批国家自然科学基金面上项目",
        "en": "Wei Pei awarded an NSFC General Program grant"
      },
      "d": {
        "zh": "2026 年度集中接收申请项目评审结果公布，学院共获批 8 项（面上 3 项、青年科学基金 C 类 5 项）。裴玮主持面上项目《光控「超原子」团簇的异构化动态机制及其超快单团簇器件构筑的理论研究》，经费 54 万元，执行期 2027.01–2030.12。",
        "en": "The school secured eight NSFC grants for 2026, including three General Program projects. Wei Pei leads the project on light-controlled isomerisation dynamics of superatom clusters and ultrafast single-cluster devices (CNY 540,000; 2027.01–2030.12)."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzU0MzUwNTYxOA==&mid=2247690308&idx=1&sn=5c204e815adc7e7152bdf2041f1280fa"
    },
    {
      "date": "2026-08-21",
      "type": "talk",
      "pl": "web",
      "src": {
        "zh": "西北师范大学物理与电子工程学院",
        "en": "College of Physics & Electronic Engineering, NWNU"
      },
      "t": {
        "zh": "裴玮、于雪克应邀赴西北师范大学开展学术交流",
        "en": "Wei Pei and Xueke Yu visit Northwest Normal University"
      },
      "d": {
        "zh": "7 月 13 日受邀参加材料物理专业暑期小学期系列课程，分别作《单团簇器件的理论设计》与《界面工程调控二维范德华异质结超快自旋动力学》报告。裴玮以 M@Au₁₂ 核壳团簇与 Au₉ 高低自旋异构体为例介绍中心原子掺杂策略，并向母校学弟学妹分享求学经历。",
        "en": "Invited lectures on 13 July within the summer-school series: theoretical design of single-cluster devices and interfacial engineering of ultrafast spin dynamics in 2D heterostructures. Wei Pei discussed central-atom doping in M@Au₁₂ and Au₉ clusters and shared his academic path with students at his alma mater."
      },
      "u": "https://wdxy.nwnu.edu.cn/2026/0821/c2487a282456/page.htm"
    },
    {
      "date": "2026-08-10",
      "type": "talk",
      "pl": "web",
      "src": {
        "zh": "兰州理工大学理学院",
        "en": "School of Science, Lanzhou Univ. of Technology"
      },
      "t": {
        "zh": "裴玮应邀在兰州理工大学作「单团簇器件的理论设计」学术报告",
        "en": "Invited talk at Lanzhou University of Technology on single-cluster devices"
      },
      "d": {
        "zh": "8 月 4 日下午报告以双膦基配体保护的 M@Au₁₂ 纳米核壳团簇为模型，阐述中心原子替位掺杂对超原子轨道与激子特性的调控，揭示「原子构型—团簇激子特性—光电功能」关联，并介绍 Au₉ 团簇中金属内核点群对称性决定自旋态的发现。",
        "en": "The 4 August lecture used diphosphine-protected M@Au₁₂ core–shell clusters to show how central-atom substitution tunes superatom orbitals and excitons, linking atomic configuration to photoelectronic function, and reported symmetry-determined spin states in Au₉ clusters."
      },
      "u": "https://www.lut.edu.cn/info/1063/127286.htm"
    },
    {
      "date": "2026-07-15",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "中国科学报 · 科学网",
        "en": "China Science Daily / ScienceNet"
      },
      "t": {
        "zh": "科学网：破解功耗墙，新研究为超低功耗芯片打通关键堵点",
        "en": "ScienceNet: a route around the power wall for ultra-low-power chips"
      },
      "d": {
        "zh": "记者李晨报道，裴玮团队联合华南师范大学在《美国化学会志》发表理论成果：在完整保留器件结构的前提下，通过极微小机械形变精准调控分子自旋态完成信息读写，从底层物理原理上规避「通电必发热」，为超低功耗存储器提供新路径。对应论文 DOI 10.1021/jacs.6c07842（周羽第一作者，裴玮等共同通讯）。",
        "en": "Reporter Li Chen covers the JACS theory work by Wei Pei's group with South China Normal University: minute mechanical deformation switches molecular spin states without altering the device framework, sidestepping Joule heating in conventional current-driven memory. DOI 10.1021/jacs.6c07842 (Yu Zhou first author; Wei Pei co-corresponding)."
      },
      "u": "https://news.sciencenet.cn/htmlnews/2026/7/568210.shtm"
    },
    {
      "date": "2026-06-27",
      "type": "group",
      "pl": "web",
      "src": {
        "zh": "扬州大学 · 学校要闻",
        "en": "Yangzhou University News"
      },
      "t": {
        "zh": "学校要闻：裴玮在单团簇自旋电子学领域取得重要研究进展",
        "en": "University news: progress in single-cluster spintronics"
      },
      "d": {
        "zh": "报道 JACS《Structure-Induced Spin Switching in Triple-Decker Metal–Ring–Metal Nanoclusters》：三层夹心团簇中穿透五元环的金属—金属键形成天然磁学通道，微观机械调控可在不破坏分子骨架的前提下触发高低自旋可逆交叉，并呈现类「纳米马达」旋转异构化与优异磁各向异性势垒。硕士研究生周羽为第一作者。",
        "en": "Coverage of the JACS paper on triple-decker metal–ring–metal nanoclusters: the metal–metal bond threading the central five-membered ring forms a magnetic channel, and mechanical control triggers reversible high-to-low spin crossover without breaking the framework. M.Sc. student Yu Zhou is the first author."
      },
      "u": "https://www.yzu.edu.cn/info/1120/126335.htm"
    },
    {
      "date": "2025-12-17",
      "type": "group",
      "pl": "web",
      "src": {
        "zh": "扬州大学物理科学与技术学院",
        "en": "School of Physics, YZU"
      },
      "t": {
        "zh": "学院报道：JACS 发表全可逆单超原子结光电子开关",
        "en": "School news: a fully reversible single-superatom photoelectronic switch in JACS"
      },
      "d": {
        "zh": "报道 JACS《Fully Reversible Photoelectronic Switching Enabled by Delocalized Excitons in a Single Superatom Junction》：18 价电子超原子团簇的激子离域带来大偶极矩，经卤化物连接体与金电极共价键合后，0.50 V 低门压下开关比达 10⁴–10⁵。裴玮为第一作者，于雪克、周思为共同通讯作者。",
        "en": "Coverage of the JACS paper: delocalised excitons in an 18-electron superatom produce a large dipole; with halide linkers to gold electrodes the junction switches fully reversibly at 0.50 V with an on/off ratio of 10⁴–10⁵. Wei Pei is the first author."
      },
      "u": "https://wlxy.yzu.edu.cn/info/1015/9153.htm"
    },
    {
      "date": "2025-06-09",
      "type": "award",
      "pl": "web",
      "src": {
        "zh": "扬州大学 · 挑战杯江苏省赛",
        "en": "Challenge Cup Jiangsu Provincial Contest"
      },
      "t": {
        "zh": "「挑战杯」省赛二等奖：氢能高效液态存储的可控路径研究",
        "en": "Second Prize, Challenge Cup Jiangsu: controllable liquid-phase hydrogen storage"
      },
      "d": {
        "zh": "第十九届「挑战杯」江苏省选拔赛（6 月 7—9 日，南京信息工程大学）中，物理学院本科生团队田佳琪、宋颖、聂梦祥、胡文杰、胡宸瑜、侯惟晔、霍如斌、周晨依的项目获二等奖，指导教师裴玮、刘永风、周敏。项目提出甲酸动态可逆储氢与激光脉冲诱导团簇动态催化，实现数月尺度的安全储氢。",
        "en": "At the 19th Challenge Cup Jiangsu provincial finals (7–9 June, NUIST), an eight-member undergraduate team from the School of Physics won second prize for dynamic reversible formic-acid hydrogen storage and laser-pulse-induced cluster catalysis. Advised by Wei Pei, Yongfeng Liu and Min Zhou."
      },
      "u": "https://xxgk.yzu.edu.cn/info/1009/23922.htm"
    },
    {
      "date": "2025-04-20",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "科技日报（人民网、环球网等转载）",
        "en": "Science and Technology Daily (syndicated)"
      },
      "t": {
        "zh": "科技日报：原子团簇促进甲酸液态储氢，提出安全高效新方案",
        "en": "Science and Technology Daily: atomic clusters enable safe formic-acid hydrogen storage"
      },
      "d": {
        "zh": "记者张晔报道：高压气态储氢存在泄漏爆炸风险，固态储氢动力学受限，而甲酸含氢量 4.4 wt% 且释氢温和可逆。裴玮带领田佳琪、宋颖等 8 名本科生提出「激光脉冲诱导原子团簇动态催化」策略，用光场控制二氧化钛原子团簇表面 CO₂ 活化态以定向调控甲酸生成路径；已受理 2 项发明专利、获 1 项软著、发表论文 4 篇，研制的设备稳定性提高 50%、产氢量提升 56%，并与扬州氢蓝科技等开展产学研合作。网络版题为《将氢气「锁」在液体里，储氢技术有了新思路》，4 月 21 日 2 版题为《安全高效的液态储氢新方案提出》，人民网、环球网、北极星、搜狐、学校官网及多家公众号转载。",
        "en": "Reporter Zhang Ye: with 4.4 wt% hydrogen and mild reversible release, formic acid avoids the explosion risk of compressed gas and the sluggish kinetics of solid hydrides. Wei Pei led eight undergraduates in a laser-pulse-induced cluster dynamic catalysis strategy that steers CO₂ hydrogenation on TiO₂ clusters toward formate. Two patents, one software copyright, four papers, and a prototype with 50% higher stability and 56% higher hydrogen output followed. Widely syndicated on 20–21 April 2025."
      },
      "u": "https://www.stdaily.com/web/gdxw/2025-04/20/content_328091.html"
    },
    {
      "date": "2023-08-09",
      "type": "talk",
      "pl": "web",
      "src": {
        "zh": "河南师范大学物理学院",
        "en": "School of Physics, Henan Normal University"
      },
      "t": {
        "zh": "裴玮应邀在河南师范大学作「掺杂调控配体金团簇光响应性质」报告",
        "en": "Invited talk at Henan Normal University on doping-tuned gold clusters"
      },
      "d": {
        "zh": "8 月 9 日报告介绍配体保护纳米核壳团簇的类富勒烯超原子特性，及其电子结构、光捕获与激发态特性对内核金属种类和团簇尺寸的依赖；以双膦基配体保护的 M@Au₁₂ 为模型，用含时密度泛函理论系统探究团簇光响应全过程。",
        "en": "The 9 August lecture introduced fullerene-like superatom behaviour in ligand-protected core–shell clusters and the dependence of optical absorption and excited states on the core metal and cluster size, using TDDFT on M@Au₁₂ as a model."
      },
      "u": "https://www.htu.edu.cn/2023/0814/c8956a280132/page.htm"
    },
    {
      "date": "2026-10-22",
      "type": "group",
      "pl": "web",
      "src": {
        "zh": "J. Phys. Chem. Lett.",
        "en": "J. Phys. Chem. Lett."
      },
      "t": {
        "zh": "JPCL 发表：Mn@Sn₁₂ 内嵌笼团簇的超快核–壳自旋转移",
        "en": "JPCL publishes ultrafast core–shell spin transfer in Mn@Sn₁₂"
      },
      "d": {
        "zh": "于雪克、裴玮等以实时含时密度泛函理论揭示飞秒激光激发下 Mn 中心与 Sn₁₂ 笼之间的自旋极化电子重分布，并发现自旋守恒弛豫远快于自旋翻转。J. Phys. Chem. Lett. 2026, 17, 12118–12124，裴玮为通讯作者。",
        "en": "Using real-time TDDFT, Xueke Yu, Wei Pei and co-workers resolve the femtosecond redistribution of spin-polarized electrons between the Mn centre and the Sn₁₂ cage, showing that spin-conserving relaxation far outpaces spin-flip relaxation. J. Phys. Chem. Lett. 2026, 17, 12118–12124; Wei Pei is the corresponding author."
      },
      "u": "https://doi.org/10.1021/acs.jpclett.6c02587"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "爱光学 · 光学期刊网（前沿进展）",
        "en": "iOptics / Optics Journal (Frontiers)"
      },
      "t": {
        "zh": "爱光学「前沿进展」：首次揭示黑磷量子点中的自陷激子",
        "en": "iOptics Frontiers: self-trapped excitons in black phosphorus quantum dots"
      },
      "d": {
        "zh": "中国激光杂志社「爱光学」以「前沿进展」栏目解读 LPR 工作，梳理尺寸、溶剂、掺杂三个调控变量，并介绍 ωB97X-D* 泛函的三重验证与 As、Sb、Bi 体系的普适性。",
        "en": "The iOptics Frontiers column walks through the LPR study, covering the three control variables (size, solvent and doping), the three-way validation of the ωB97X-D* functional, and the extension to As, Sb and Bi puckered quantum dots."
      },
      "u": "https://49041402www.opticsjournal.net/J/NewOptics/News/PT260905000012PvSyV.html"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "科学材料站（微信公众号）",
        "en": "SCI Materials Hub (WeChat)"
      },
      "t": {
        "zh": "科学材料站深度解读：黑磷量子点自陷激子的尺寸、溶剂与掺杂调控",
        "en": "SCI Materials Hub: how size, solvent and doping govern STEs in BPQDs"
      },
      "d": {
        "zh": "逐图解读 LPR 论文核心图版，说明量子限域是 STE 的「主开关」、氧硫高浓度掺杂增强而氟始终抑制自陷，并指出深 STE 对环境扰动具有鲁棒性。",
        "en": "A figure-by-figure reading of the LPR paper: quantum confinement as the master switch for STEs, concentration-dependent enhancement by O/S doping versus persistent suppression by F, and the robustness of deep STEs against environmental perturbations."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzA5NjI0NTY4MA==&mid=2247611267&idx=8&sn=27606969ba0ef36c9d688f36948b1fe8"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "研之成理（微信公众号）",
        "en": "Yan Zhi Cheng Li (WeChat)"
      },
      "t": {
        "zh": "研之成理：LPR 纯计算工作解读黑磷量子点自陷激子",
        "en": "Yan Zhi Cheng Li: a computational account of STEs in BPQDs"
      },
      "d": {
        "zh": "以「一句话亮点」加分节图解的形式解读 LPR 论文，附研究方法、八个分节结论与完整论文信息，供读者快速把握纯计算工作的设计逻辑。",
        "en": "A structured walkthrough of the LPR paper with highlighted takeaways, sectioned figures, methods and full bibliographic details for a quick grasp of the all-computational design logic."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzUxMDMzODg2Ng==&mid=2247833427&idx=6&sn=feef49e4c5012d069c61495e8e547429"
    },
    {
      "date": "2026-06-10",
      "type": "group",
      "pl": "wechat",
      "src": {
        "zh": "扬州大学物理科学与技术学院（微信公众号）",
        "en": "School of Physical Science and Technology, YZU (WeChat)"
      },
      "t": {
        "zh": "学院「挑战杯」经验分享会：裴玮受邀指导，宋颖分享备赛经验",
        "en": "Challenge Cup workshop: Wei Pei advises, Ying Song shares competition experience"
      },
      "d": {
        "zh": "分享会围绕选题、团队协作与答辩展开。裴玮提醒选题要「大视角、小切口」、避免纯理论抽象化；本科生宋颖作为获奖学生代表分享选题、材料申报、团队分工与专利申请经验。",
        "en": "The workshop covered topic selection, teamwork and defence. Wei Pei advised choosing a broad perspective with a narrow entry point; undergraduate Ying Song shared hands-on experience in topic selection, application materials, team roles and patent strategy."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzU0MzUwNTYxOA==&mid=2247687979&idx=1&sn=f06aa21503c07bb9db97f1b902f32bee"
    },
    {
      date: "2026-10-20", type: "award", pl: "", src: { zh: "课题组", en: "Group" },
      t: { zh: "周羽获 2026 年研究生国家奖学金，连续两年获此荣誉", en: "Yu Zhou receives the 2026 National Scholarship, his second consecutive award" },
      d: { zh: "硕士研究生周羽继 2025 年后再次获评研究生国家奖学金。其在学期间以第一作者在 JACS 发表三层金属–环–金属团簇自旋翻转工作。", en: "M.Sc. student Yu Zhou has been awarded the National Scholarship for Graduate Students for a second consecutive year, following his first-author JACS paper on spin switching in triple-decker clusters." }
    },
    {
      date: "2026-09-04", type: "media", pl: "wechat", src: { zh: "材料科学与工程（微信公众号）", en: "Materials Science & Engineering (WeChat)" },
      t: { zh: "纯计算一区顶刊 LPR：首次揭示黑磷量子点中的自陷激子", en: "LPR: self-trapped excitons in black phosphorus quantum dots" },
      d: { zh: "解读裴玮参与通讯的 LPR 工作，系统梳理尺寸、溶剂与边缘掺杂三个变量如何调控自陷激子的形成与发射。", en: "A detailed walkthrough of the LPR work co-corresponding to Wei Pei, covering how size, solvent and edge doping govern self-trapped exciton formation and emission." },
      u: "https://c.m.163.com/news/a/L60593OQ05118KMO.html"
    },
    {
      date: "2026-09-01", pin: 1, type: "group", pl: "", src: { zh: "课题组", en: "Group" },
      t: { zh: "2027 级硕士、博士研究生招生中", en: "Recruiting M.Sc. and Ph.D. students for 2027" },
      d: { zh: "招收物理学、微电子、光科等方向研究生。欢迎对团簇物理、激发态动力学与计算材料学感兴趣的同学来信联系。", en: "We welcome applicants in physics, microelectronics and optical science with an interest in cluster physics, excited-state dynamics and computational materials science." }
    },
    {
      date: "2026-08-21", type: "talk", pl: "web", src: { zh: "西北师范大学 物理与电子工程学院", en: "College of Physics & Electronic Engineering, NWNU" },
      t: { zh: "裴玮与于雪克应邀赴西北师大开展学术交流", en: "Invited talks at Northwest Normal University" },
      d: { zh: "7 月 13 日作题为「单团簇器件的理论设计」的报告，并与材料物理专业学生分享求学经历。", en: "Talk on \"Theoretical design of single-cluster devices\" on 13 July, followed by an informal session with materials physics students." },
      u: "https://wdxy.nwnu.edu.cn/2026/0821/c2487a282456/page.htm"
    },
    {
      date: "2026-08-05", type: "talk", pl: "web", src: { zh: "兰州理工大学 理学院", en: "School of Science, Lanzhou University of Technology" },
      t: { zh: "扬州大学裴玮来校学术交流：单团簇器件的理论设计", en: "Seminar at Lanzhou University of Technology" },
      d: { zh: "应理学院邀请作专题报告，介绍 M@Au₁₂ 核壳团簇中心原子替位掺杂调控超原子物性的最新进展。", en: "Invited seminar covering recent progress on tuning superatomic properties of M@Au₁₂ core–shell clusters via central-atom substitution." },
      u: "https://lixue.lut.edu.cn/info/1212/8071.htm"
    },
    {
      date: "2026-06-27", type: "media", pl: "wechat", src: { zh: "计算材料学（微信公众号）", en: "Computational Materials (WeChat)" },
      t: { zh: "（纯计算）扬州大学/华南师范大学 JACS：三层金属–环–金属纳米团簇中结构诱导的自旋翻转", en: "JACS: structure-induced spin switching in triple-decker metal–ring–metal clusters" },
      d: { zh: "梳理论文投稿与接收时间线，并逐图解读五幅核心图版。", en: "A figure-by-figure walkthrough of the paper, including its submission and acceptance timeline." },
      u: "http://mp.weixin.qq.com/s?__biz=MzA3NDk5NDA5OA==&mid=2454873413&idx=4&sn=d20ff0938f6d165af96d02126d9af7c4&chksm=894b454bf8ea6e3f1cbddfa446301a7cb89c8ae333e12b8c537dff95fa7f49d571b676a3fc3d#rd"
    },
    {
      date: "2026-06-26", type: "group", pl: "wechat", src: { zh: "扬州大学物理科学与技术学院（微信公众号）", en: "School of Physical Science and Technology, YZU (WeChat)" },
      t: { zh: "我院青年教师裴玮在单团簇自旋电子学领域取得重要研究进展", en: "Progress in single-cluster spintronics published in JACS" },
      d: { zh: "研究成果以 Structure-Induced Spin Switching in Triple-Decker Metal–Ring–Metal Nanoclusters 在线发表于 JACS；硕士研究生周羽为第一作者，裴玮、于雪克与周思为共同通讯作者。", en: "The work appeared in JACS, with M.Sc. student Yu Zhou as first author and Wei Pei, Xueke Yu and Si Zhou as co-corresponding authors." },
      u: "http://mp.weixin.qq.com/s?__biz=MzU0MzUwNTYxOA==&mid=2247688418&idx=1&sn=9cb678c4285d75968da052b6dae9b34f&chksm=fa5ccaff445614ac26bda6d7fae8742bb6e6e8be5adcfa9046ecef3db532cbcb2fe89403fb57#rd"
    },
    {
      date: "2026-06-25", type: "media", pl: "wechat", src: { zh: "化学加（微信公众号）", en: "Huaxuejia (WeChat)" },
      t: { zh: "【纳米】结构诱导的三层金属–环–金属纳米团簇自旋翻转", en: "Structure-induced spin switching in triple-decker clusters" },
      d: { zh: "以 [Cp–V(cyclo-Sb₅)V–Cp]⁻ 为模型体系，结合第一性原理、CASSCF 与非平衡格林函数，建立「结构形变—电子重构—磁性翻转—输运响应」的全链条图像。", en: "Using [Cp–V(cyclo-Sb₅)V–Cp]⁻ as a model, first-principles, CASSCF and NEGF methods establish a full chain from structural deformation to electronic reconstruction, magnetic switching and transport response." },
      u: "http://mp.weixin.qq.com/s?__biz=MzAwOTExNzg4Nw==&mid=2657946527&idx=6&sn=df027d769eb8fc0bc9079c1160b08b2d&chksm=8121a1a1728b7cfddc1b7f0cf1b1f6d30242427840d59f5bf9629e7660affb09a912131021dc#rd"
    },
    {
      date: "2025-12-08", type: "media", pl: "wechat", src: { zh: "扬州大学（微信公众号）", en: "Yangzhou University (WeChat)" },
      t: { zh: "周讯｜扬州大学新闻集锦：我校青年教师裴玮在 JACS 发表研究论文", en: "University weekly: JACS paper by Wei Pei featured" },
      d: { zh: "校方周讯收录该成果，介绍单超原子结中离域激子实现的全可逆光电开关。", en: "The university's weekly digest features the work on fully reversible photoelectronic switching via delocalised excitons." },
      u: "http://mp.weixin.qq.com/s?__biz=Mzg4NTk3ODkyNw==&mid=2247547200&idx=1&sn=6329bc79588e45bfa489aa765065664d&chksm=cee3babd8b64fe7d4a307e766dbe12d83c4614112356cbe42d57fef602d42ffed5b11ee1659b#rd"
    },
    {
      date: "2025-12-06", type: "media", pl: "wechat", src: { zh: "可研易绘（微信公众号）", en: "Keyan Yihui (WeChat)" },
      t: { zh: "JACS｜扬州大学裴玮/于雪克 & 华南师大周思：基于单超原子结中离域激子的全可逆光电开关", en: "JACS: fully reversible photoelectronic switching in a single superatom junction" },
      d: { zh: "从单分子开关的器件微型化背景出发，梳理超原子构型设计与器件性能之间的关系。", en: "Frames the work within device miniaturisation and explains how superatomic configuration governs device performance." },
      u: "http://mp.weixin.qq.com/s?__biz=Mzk0NjI1NDU1OQ==&mid=2247511056&idx=2&sn=239dc74a80fee3462b7503f2e93a2802&chksm=c21efcd522908c57ea8d6827276c1f171dcacddf99ec68a567316b20a11338c6f6ec556e5759#rd"
    },
    {
      date: "2025-12-05", type: "group", pl: "wechat", src: { zh: "扬州大学物理科学与技术学院（微信公众号）", en: "School of Physical Science and Technology, YZU (WeChat)" },
      t: { zh: "我院青年教师裴玮在《Journal of the American Chemical Society》期刊发表研究论文", en: "Paper published in the Journal of the American Chemical Society" },
      d: { zh: "M@Au₁₂ 超原子团簇在 0.50 V 低栅压下实现全可逆光电导开关，开关比达 10⁴–10⁵；裴玮为论文第一作者。", en: "M@Au₁₂ superatomic clusters deliver fully reversible photoconductive switching at 0.50 V gate bias with an on/off ratio of 10⁴–10⁵; Wei Pei is first author." },
      u: "http://mp.weixin.qq.com/s?__biz=MzU0MzUwNTYxOA==&mid=2247677712&idx=1&sn=ed0bcfa19b06803185e79994fefbc6cd&chksm=fa3cca289a23c1f4c97bc1f1064997f3399cdc6816bf24e5e295976f92c5050e2b98ba45479f#rd"
    },
    {
      date: "2025-10-15", type: "award", pl: "", src: { zh: "课题组", en: "Group" },
      t: { zh: "周羽、杨晶、周吉祥获 2025 年研究生国家奖学金", en: "Three group members receive the 2025 National Scholarship" },
      d: { zh: "三位研究生同时获评 2025 年研究生国家奖学金，此前均获校级学业奖学金。", en: "Three graduate students received the 2025 National Scholarship, following earlier academic scholarships at university level." }
    },
    {
      date: "2025-09-20", type: "media", pl: "wechat", src: { zh: "科匠文化（微信公众号）", en: "Kejiang Culture (WeChat)" },
      t: { zh: "扬大-裴玮团队 AFM：异质原子掺杂原子精确的金纳米团簇高–低自旋异构体", en: "AFM: heteroatom doping induces high–low spin isomers in atomically precise Au clusters" },
      d: { zh: "中心替位掺杂 Fe/Cr/Mn 构建 M@Au₈，高/低自旋异构由金属内核点群对称性主导；硕士研究生杨晶为第一作者。", en: "Central substitution with Fe/Cr/Mn yields M@Au₈, where high/low-spin isomers are governed by the point-group symmetry of the metal core; M.Sc. student Jing Yang is first author." },
      u: "http://mp.weixin.qq.com/s?__biz=MzkyMjIwMTA0MA==&mid=2247532703&idx=1&sn=b6634efe50588278a4deec3f190181dd&chksm=c05b1155727eb0e7554d78023c287cd802cdf432c3c7e7a0d034b3faa2105296fa8c57aa36a0#rd"
    },
    {
      date: "2024-11-15", type: "award", pl: "", src: { zh: "课题组", en: "Group" },
      t: { zh: "本科生田佳琪获第 18 届「挑战杯」主体赛国家特等奖", en: "Undergraduate Jiaqi Tian wins national grand prize at the 18th Challenge Cup" },
      d: { zh: "同期获本科生国家奖学金、扬州大学一等校长奖学金，推免至南京大学直接攻读博士学位。", en: "She also received the National Scholarship and the First-class Presidential Scholarship, and is now pursuing a direct Ph.D. at Nanjing University." }
    },
    {
      date: "2024-06-20", type: "award", pl: "", src: { zh: "扬州大学", en: "Yangzhou University" },
      t: { zh: "入选扬州大学「青蓝工程」优秀青年骨干教师", en: "Selected for the \"Qinglan Project\" Outstanding Young Faculty program" },
      d: { zh: "2023 年入选扬州市「绿杨金凤」人才计划，2024 年入选校「青蓝工程」优秀青年骨干教师。", en: "Selected for the Lüyang Jinfeng Talent Program (Yangzhou, 2023) and the Qinglan Project (YZU, 2024)." }
    },
    {
      "date": "2026-10-25",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "计算材料学（微信公众号）",
        "en": "Computational Materials (WeChat)"
      },
      "t": {
        "zh": "(纯计算) 扬州大学 /南京理工大学Phys. Rev. B: CrI3/α-In2Se3异质结中铁电极化切换的超快自旋动力学",
        "en": "(Pure computation) YZU / NJUST Phys. Rev. B: ferroelectric switching of ultrafast spin dynamics in CrI3/α-In2Se3"
      },
      "d": {
        "zh": "在线发表了 扬州大学 裴玮 副教授、张秀云教授和南京理工大学孙久雨副教授课题组的研究论文，题目为《Ferroelectric polarization switches ultrafast spin dynamics in CrI3/α−In2Se3 heterostructure》。原文来自「科研任我行」的「纯计算」专栏。",
        "en": "A reprint of the Pure Computation column (originally from Keyan Ren Wo Xing) covering the Phys. Rev. B paper by Wei Pei, Xiuyun Zhang and Jiuyu Sun on ferroelectric control of ultrafast spin dynamics."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzA3NDk5NDA5OA==&mid=2454876105&idx=5&sn=99b7eab2980affb27d3bcec3a080d563"
    },
    {
      "date": "2026-09-28",
      "type": "group",
      "pl": "web",
      "src": {
        "zh": "Phys. Rev. B · APS",
        "en": "Physical Review B · APS"
      },
      "t": {
        "zh": "Phys. Rev. B 发表：铁电极化切换 CrI₃/α-In₂Se₃ 异质结的超快自旋动力学",
        "en": "Phys. Rev. B: ferroelectric switching of ultrafast spin dynamics in CrI3/In2Se3"
      },
      "d": {
        "zh": "论文 2026 年 9 月 28 日在线发表（114, 185428；DOI: 10.1103/61jx-t2ky）。于雪克为第一作者，张秀云、孙久雨、裴玮等合作；TDDFT 结合非绝热分子动力学表明，铁电极化方向决定光激发载流子走层间转移还是直接层内自旋翻转两条弛豫路径。2026-04-07 投稿，2026-09-14 接收。",
        "en": "Published online 28 September 2026 as Phys. Rev. B 114, 185428 (DOI 10.1103/61jx-t2ky). Xueke Yu is first author, with Xiuyun Zhang, Jiuyu Sun and Wei Pei among the co-authors. TDDFT plus nonadiabatic molecular dynamics shows that the ferroelectric polarisation selects between interlayer charge transfer and direct intralayer spin flip."
      },
      "u": "https://doi.org/10.1103/61jx-t2ky"
    },
    {
      "date": "2026-09-28",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "科研任我行（微信公众号）",
        "en": "Keyan Ren Wo Xing (WeChat)"
      },
      "t": {
        "zh": "「纯计算」逐图解读：CrI₃/α-In₂Se₃ 铁电极化控制的超快自旋动力学",
        "en": "Pure Computation column: a figure-by-figure reading of ferroelectric spin control"
      },
      "d": {
        "zh": "按六幅图版拆解 CrI₃/α-In₂Se₃ 的几何电子结构、含时磁矩、含时态密度与自旋电子弛豫，并列出投稿、接收与在线发表时间线。该文后被「计算材料学」转载。",
        "en": "Walks through the six figures on geometry, time-dependent moments, time-dependent density of states and spin-carrier relaxation, with the full submission-to-publication timeline. Later reprinted by Computational Materials."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzkxOTQxNDQyNw==&mid=2247546388&idx=3&sn=2f1457e99d28f2fe8831ea79867dfe5a"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "化学加（微信公众号）",
        "en": "Huaxuejia (WeChat)"
      },
      "t": {
        "zh": "化学加「计算」栏目：黑磷量子点自陷激子的尺寸、溶剂与掺杂调控",
        "en": "Huaxuejia: size, solvent and dopant control of self-trapped excitons"
      },
      "d": {
        "zh": "以要点形式梳理 LPR 纯计算工作：量子限域越强自陷越深（重组能 2.07 → 0.19 eV），溶剂介电屏蔽削弱自陷，边缘掺杂低浓度钝化、高浓度增强；裴玮、赵福利、刘天辉为通讯作者。",
        "en": "A bullet-point summary of the LPR work: stronger confinement deepens the self-trapped exciton (reorganisation energy 2.07 to 0.19 eV), dielectric screening weakens it, and edge doping is concentration dependent. Wei Pei, Fuli Zhao and Tianhui Liu are corresponding authors."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzAwOTExNzg4Nw==&mid=2657952677&idx=4&sn=26e3d76250a4d6f6ee467991b84786cf"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "爱光学 · 前沿进展（微信公众号）",
        "en": "Aiguangxue · Frontiers (WeChat)"
      },
      "t": {
        "zh": "爱光学公众号「前沿进展」：首次揭示黑磷量子点中的自陷激子",
        "en": "Aiguangxue Wechat Frontiers: self-trapped excitons in black phosphorus quantum dots"
      },
      "d": {
        "zh": "从软晶格中强激子–声子耦合切入，介绍大湾区大学理学院与中山大学团队如何用第一性原理计算确立尺寸、溶剂、掺杂三个调控变量，并验证 ωB97X-D* 泛函相对 CCSD 仅 0.01 eV 偏差。",
        "en": "Starting from strong exciton–phonon coupling in soft lattices, it explains how the Great Bay University and Sun Yat-sen University teams established size, solvent and doping as the three control variables and validated the ωB97X-D* functional to within 0.01 eV of CCSD."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=Mzg5NDY3NjU2Ng==&mid=2247573138&idx=2&sn=5a91c2e33f774777393525ad3a8c155d"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "邃瞳科学云（微信公众号）",
        "en": "Suitong Science Cloud (WeChat)"
      },
      "t": {
        "zh": "邃瞳科学云：LPR 纯计算一区顶刊解读黑磷量子点自陷激子",
        "en": "Suitong Science Cloud: a detailed reading of the LPR self-trapped exciton paper"
      },
      "d": {
        "zh": "分八节系统解读方法与结论，列出论文信息、作者与通讯单位（裴玮 / 扬州大学，赵福利 / 中山大学，刘天辉 / 大湾区大学）以及计算资源与基金支持。",
        "en": "An eight-section walkthrough of methods and results, listing the paper details, authors, corresponding affiliations (Wei Pei / YZU, Fuli Zhao / SYSU, Tianhui Liu / GBAU), computing resources and funding."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzU1MTgwNzIyNA==&mid=2247817956&idx=2&sn=9860d2cda6179ad6e77bb2d9fcc047ef"
    },
    {
      "date": "2026-09-05",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "科研任我行（微信公众号）",
        "en": "Keyan Ren Wo Xing (WeChat)"
      },
      "t": {
        "zh": "「纯计算」专栏：大湾区大学 / 中山大学 LPR 自陷激子工作",
        "en": "Pure Computation column: the GBAU / SYSU LPR self-trapped exciton work"
      },
      "d": {
        "zh": "整理期刊、卷号与 DOI（Laser Photonics Rev. 2026, e71759；10.1002/lpor.71759），并逐图说明泛函验证、尺寸效应、溶剂屏蔽、掺杂双重性与 VA 族量子点普适性。",
        "en": "Records the journal reference (Laser Photonics Rev. 2026, e71759; DOI 10.1002/lpor.71759) and covers functional benchmarking, size effects, solvent screening, the dual role of doping and the generality across pnictogen quantum dots."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzkxOTQxNDQyNw==&mid=2247543949&idx=2&sn=ef59ca08f55b9fb81f1be5d719eeacd4"
    },
    {
      "date": "2026-06-27",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "扬州大学新闻网 · 物理学院 · 网络思政中心",
        "en": "YZU News, School of Physics & Online Ideological Education Centre"
      },
      "t": {
        "zh": "校新闻网／学院／网络思政中心同步转载单团簇自旋电子学进展",
        "en": "University news portal, school and campus centres relay the single-cluster spintronics result"
      },
      "d": {
        "zh": "同一篇通稿由学校新闻网、物理科学与技术学院（集成电路学院）与网络思想政治工作中心同步发布，说明硕士研究生周羽为第一作者，裴玮、于雪克与周思为共同通讯作者，并获国家重点研发计划资助。",
        "en": "The same release was carried by the university news portal, the School of Physical Science and Technology and the online ideological education centre, noting Yu Zhou as first author, Wei Pei, Xueke Yu and Si Zhou as co-corresponding authors, and national R&D programme support."
      },
      "u": "https://news.yzu.edu.cn/info/1002/12370.htm"
    },
    {
      "date": "2026-06-25",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "X-MOL 资讯",
        "en": "X-MOL News"
      },
      "t": {
        "zh": "X-MOL 资讯：结构诱导的三层金属–环–金属纳米团簇自旋翻转",
        "en": "X-MOL News: structure-induced spin switching in triple-decker nanoclusters"
      },
      "d": {
        "zh": "逐图解读 JACS 工作：中央 E₅ 环垂直平移约 0.35 Å 或旋转约 58° 触发高低自旋交叉；单分子结高低自旋态零偏压电导分别为 25.4 μS 与 0.26 μS，开关比近两个数量级。",
        "en": "A figure-by-figure account of the JACS paper: a 0.35 Å shift or 58° rotation of the central E5 ring drives spin crossover, and the junction conductance changes from 25.4 to 0.26 μS between spin states."
      },
      "u": "https://m.x-mol.com/news/955498"
    },
    {
      "date": "2026-06-24",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "科研任我行（微信公众号）",
        "en": "Keyan Ren Wo Xing (WeChat)"
      },
      "t": {
        "zh": "「纯计算」JACS 解读：三层夹心团簇中结构诱导的自旋翻转",
        "en": "Pure Computation column: structure-induced spin switching in triple-decker clusters"
      },
      "d": {
        "zh": "给出投稿（2026-04-16）与接收（2026-06-16）时间线，并按五幅图版梳理几何结构、磁性质、温度依赖的中心环旋转与单分子结输运。",
        "en": "Records the submission and acceptance timeline and walks through the five figures on geometry, magnetism, temperature-driven ring rotation and single-molecule junction transport."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzkxOTQxNDQyNw==&mid=2247541480&idx=3&sn=27cd55647d174c4ad7cf4bf26e488365"
    },
    {
      "date": "2025-12-04",
      "type": "media",
      "pl": "web",
      "src": {
        "zh": "扬州大学官网 · 学校要闻",
        "en": "Yangzhou University News"
      },
      "t": {
        "zh": "学校要闻：单超原子结中实现全可逆光电子开关",
        "en": "University news: a fully reversible optoelectronic switch in a single superatom junction"
      },
      "d": {
        "zh": "校方报道裴玮在单分子光电子学领域的进展：M@Au₁₂ 超原子团簇借助离域激子，在低栅压下实现全可逆光电导开关，为低功耗器件提供新路径。",
        "en": "University coverage of the JACS work in which delocalised excitons in M@Au12 superatomic clusters enable fully reversible photoconductive switching at low gate bias."
      },
      "u": "https://www.yzu.edu.cn/info/1120/123832.htm"
    },
    {
      "date": "2025-05-12",
      "type": "group",
      "pl": "web",
      "src": {
        "zh": "Adv. Funct. Mater. · Wiley",
        "en": "Advanced Functional Materials · Wiley"
      },
      "t": {
        "zh": "Adv. Funct. Mater. 发表：M@Au₈ 核壳团簇的高–低自旋异构体",
        "en": "AFM: high-low spin isomers in M@Au8 core-shell clusters"
      },
      "d": {
        "zh": "论文 2025 年 5 月 12 日在线发表（2507144；DOI: 10.1002/adfm.202507144）。硕士研究生杨晶为第一作者；中心替位掺杂 Fe/Cr/Mn 使高自旋态呈 C₂ 皇冠构型、低自旋态呈 D₂ 蝴蝶构型，自旋异构由 M@Au₈ 核的点群对称性主导。",
        "en": "Published online 12 May 2025 (2507144; DOI 10.1002/adfm.202507144). M.Sc. student Jing Yang is first author; Fe/Cr/Mn substitution yields C2 crown high-spin and D2 butterfly low-spin isomers governed by the point-group symmetry of the M@Au8 core."
      },
      "u": "https://doi.org/10.1002/adfm.202507144"
    },
    {
      "date": "2025-05-12",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "功能磁性材料（微信公众号）",
        "en": "Functional Magnetic Materials (WeChat)"
      },
      "t": {
        "zh": "功能磁性材料：杂原子掺杂诱导原子级精确金团簇高低自旋异构",
        "en": "Functional Magnetic Materials: doping-induced spin isomers in atomically precise Au clusters"
      },
      "d": {
        "zh": "从单原子磁体需超低温与超高真空的限制切入，逐图解读 M@Au₈ 异构体的电子结构、磁化率、EPR、光吸收与单团簇结输运。",
        "en": "Frames the work against the cryogenic and ultra-high-vacuum limits of single-atom magnets and walks through electronic structure, susceptibility, EPR, optical absorption and single-cluster junction transport."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzkzMjY2ODUyNw==&mid=2247485554&idx=1&sn=7e923756842252a86d6a5c51096d80a6"
    },
    {
      "date": "2025-05-12",
      "type": "media",
      "pl": "wechat",
      "src": {
        "zh": "科研任我行（微信公众号）",
        "en": "Keyan Ren Wo Xing (WeChat)"
      },
      "t": {
        "zh": "「纯计算」AFM 解读：配体金团簇高低自旋异构与单簇结输运",
        "en": "Pure Computation column: spin isomers and transport in ligand-protected Au clusters"
      },
      "d": {
        "zh": "梳理中心替位掺杂 Fe/Cr/Mn 构建 M@Au₈ 的思路，以及势能曲线、磁化率、EPR 与透射谱中的构效关系。",
        "en": "Covers the central-substitution strategy for M@Au8 and the structure-property relations seen in potential-energy curves, magnetic susceptibility, EPR and transmission spectra."
      },
      "u": "http://mp.weixin.qq.com/s?__biz=MzkxOTQxNDQyNw==&mid=2247520687&idx=2&sn=ad424e044c4e3d486f8ef20fbefddff8"
    }
  ],

  /* ---------------- 招生 ---------------- */
  join: {
    intro: {
      zh: "课题组每年招收物理学、微电子技术与光科方向的硕士与博士研究生，也欢迎本科生提前进入实验室参与科研训练。我们不要求你入学时就掌握所有计算方法，但希望你对该领域真正好奇，并愿意把一个问题追到底。",
      en: "We admit M.Sc. and Ph.D. students in physics, microelectronics and optical science each year, and we welcome undergraduates who wish to start research training early. You do not need to arrive with every computational method in hand — but genuine curiosity and the patience to follow a problem to the end are essential."
    },
    blocks: [
      {
        h: { zh: "招生方向", en: "What we work on" },
        p: {
          zh: "配体保护金属团簇的结构与电子结构、激发态动力学、功能团簇逆向设计、单团簇器件量子输运。具体课题会根据你的背景与兴趣，在组内现有项目框架下共同确定。",
          en: "Structure and electronic structure of ligand-protected metal clusters, excited-state dynamics, inverse design of functional clusters, and quantum transport in single-cluster devices. Specific projects are defined together, within the group's ongoing programmes, according to your background and interests."
        }
      },
      {
        h: { zh: "我们期待你具备", en: "What we look for" },
        list: [
          { zh: "物理、材料、化学或微电子相关背景，具备固体物理与量子力学基础", en: "A background in physics, materials, chemistry or microelectronics, with foundations in solid-state physics and quantum mechanics" },
          { zh: "愿意学习编程与计算工具（Python / Fortran / VASP / Gaussian 等），有 Linux 使用经验更佳", en: "Willingness to learn programming and computational tools (Python, Fortran, VASP, Gaussian); Linux experience is a plus" },
          { zh: "能阅读英文文献，并有把结果写清楚的意愿", en: "Ability to read English literature and a willingness to write results up clearly" },
          { zh: "主动、诚实、能与人合作——这三点比已有技能更重要", en: "Initiative, honesty and the ability to collaborate — these matter more than existing skills" }
        ]
      },
      {
        h: { zh: "你在这里能得到", en: "What we offer" },
        list: [
          { zh: "充足的计算资源：国家超级计算天津中心及校内外集群机时", en: "Generous computing resources, including allocations at the National Supercomputer Center in Tianjin and local clusters" },
          { zh: "从选题到论文写作的完整训练，组内每周个别讨论", en: "End-to-end training from problem selection to paper writing, with weekly individual discussions" },
          { zh: "与大连理工大学、华南师范大学等单位的常态化合作与交流机会", en: "Regular collaboration and exchange with groups at Dalian University of Technology, South China Normal University and elsewhere" },
          { zh: "按学校规定发放的奖助学金，以及成果发表后的组内奖励", en: "University scholarships and stipends, plus group-level awards for publications" }
        ]
      },
      {
        h: { zh: "如何申请", en: "How to apply" },
        p: {
          zh: "请将个人简历、成绩单（附排名）、简要的研究兴趣说明（不超过一页）合并为一个 PDF，发送至 pwei@yzu.edu.cn，邮件标题注明「研究生申请-姓名-学校」。我们会在两周内回复；若方向匹配，会安排一次线上交流。",
          en: "Send a single PDF containing your CV, transcript (with ranking) and a one-page statement of research interests to pwei@yzu.edu.cn, with the subject line \"Graduate application – Name – University\". We reply within two weeks, and arrange an online meeting when there is a good fit."
        }
      }
    ],
    aside: [
      { k: { zh: "招生专业", en: "Programs" }, v: { zh: "物理学、微电子技术、光科等硕士（学硕 + 专硕）", en: "M.Sc. in physics, microelectronics, optical science (academic and professional)" } },
      { k: { zh: "博士招生", en: "Ph.D." }, v: { zh: "凝聚态物理方向，2027 年起可招收博士生", en: "Condensed matter physics, from 2027" } },
      { k: { zh: "本科生", en: "Undergraduates" }, v: { zh: "常年接收科研训练与毕业论文，建议大二下学期起联系", en: "Research training and theses year-round; contact from the second year" } },
      { k: { zh: "博士后", en: "Postdocs" }, v: { zh: "欢迎计算材料学 / 凝聚态物理背景的博士联系", en: "Ph.D. holders in computational materials or condensed matter are welcome to get in touch" } }
    ]
  }
};
