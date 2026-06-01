import { useState, useRef, useCallback } from "react";
import {
  Sun,
  LayoutDashboard,
  ScanSearch,
  History,
  Settings,
  Bell,
  Search,
  ChevronRight,
  ChevronLeft,
  Upload,
  Image as ImageIcon,
  Thermometer,
  Eye,
  Scan,
  Cpu,
  Target,
  BarChart3,
  Download,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Zap,
  Languages,
  SlidersHorizontal,
  ToggleLeft,
  ToggleRight,
  FileImage,
  Crosshair,
  Layers,
  Palette,
  RotateCcw,
  Grid3x3,
  Activity,
  TrendingUp,
  Shield,
  CircleDot,
} from "lucide-react";

type NavItem = "dashboard" | "detection" | "history" | "settings";
type ImageType = "visible" | "el" | "thermo";
type TaskType = "detection" | "segmentation";
type Lang = "zh" | "en";

interface DetectionResult {
  id: number;
  type: string;
  confidence: number;
  bbox: [number, number, number, number];
  color: string;
}

const DEFECT_COLORS: Record<string, string> = {
  crack: "#ef4444",
  hotspot: "#f97316",
  shadow: "#8b5cf6",
  dirty: "#eab308",
  broken: "#ec4899",
  normal: "#22c55e",
};

const DEFECT_LABELS: Record<string, Record<Lang, string>> = {
  crack: { zh: "裂纹", en: "Crack" },
  hotspot: { zh: "热斑", en: "Hotspot" },
  shadow: { zh: "阴影", en: "Shadow" },
  dirty: { zh: "污渍", en: "Dirty" },
  broken: { zh: "破碎", en: "Broken" },
  normal: { zh: "正常", en: "Normal" },
};

const NAV_ITEMS: { key: NavItem; icon: typeof LayoutDashboard; label: Record<Lang, string> }[] = [
  { key: "dashboard", icon: LayoutDashboard, label: { zh: "仪表盘", en: "Dashboard" } },
  { key: "detection", icon: ScanSearch, label: { zh: "检测", en: "Detection" } },
  { key: "history", icon: History, label: { zh: "历史", en: "History" } },
  { key: "settings", icon: Settings, label: { zh: "设置", en: "Settings" } },
];

const MOCK_HISTORY = [
  { id: 1, filename: "EL_panel_001.tif", type: "crack", confidence: 0.94, time: "2026-05-31 14:23", status: "confirmed" },
  { id: 2, filename: "VIS_module_027.jpg", type: "dirty", confidence: 0.78, time: "2026-05-31 13:45", status: "pending" },
  { id: 3, filename: "EL_panel_005.tif", type: "hotspot", confidence: 0.89, time: "2026-05-31 12:10", status: "confirmed" },
  { id: 4, filename: "THERM_array_012.png", type: "shadow", confidence: 0.65, time: "2026-05-31 11:32", status: "review" },
  { id: 5, filename: "EL_panel_019.tif", type: "broken", confidence: 0.97, time: "2026-05-31 10:05", status: "confirmed" },
  { id: 6, filename: "VIS_module_033.jpg", type: "normal", confidence: 0.99, time: "2026-05-31 09:18", status: "confirmed" },
];

const MOCK_DETECTIONS: DetectionResult[] = [
  { id: 1, type: "crack", confidence: 0.94, bbox: [120, 80, 280, 200], color: DEFECT_COLORS.crack },
  { id: 2, type: "hotspot", confidence: 0.87, bbox: [350, 150, 480, 280], color: DEFECT_COLORS.hotspot },
  { id: 3, type: "dirty", confidence: 0.72, bbox: [50, 300, 200, 420], color: DEFECT_COLORS.dirty },
];

export default function App() {
  const [activeNav, setActiveNav] = useState<NavItem>("detection");
  const [lang, setLang] = useState<Lang>("zh");
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [imageType, setImageType] = useState<ImageType>("el");
  const [taskType, setTaskType] = useState<TaskType>("detection");
  const [selectedModel, setSelectedModel] = useState("yolov8-EL-v3");
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.5);
  const [iouThreshold, setIouThreshold] = useState(0.45);
  const [pseudoColor, setPseudoColor] = useState(false);
  const [rotateCorrection, setRotateCorrection] = useState(true);
  const [keystoneCorrection, setKeystoneCorrection] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [notifications] = useState(3);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = useCallback(
    (zh: string, en: string) => (lang === "zh" ? zh : en),
    [lang]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setUploadedImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => setUploadedImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const filteredDetections = MOCK_DETECTIONS.filter(
    (d) => d.confidence >= confidenceThreshold
  );

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-panel-900 text-slate-200">
      <div className="noise-overlay" />
      <div className="grid-pattern" />

      {/* ===== LEFT SIDEBAR ===== */}
      <aside className="relative z-10 flex w-64 shrink-0 flex-col border-r border-white/5 bg-panel-900/80 backdrop-blur-xl">
        <div className="scan-line" />

        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-solar-400 to-solar-500 shadow-lg shadow-solar-500/20">
            <Sun className="h-6 w-6 text-panel-900" />
          </div>
          <div>
            <h1 className="glow-text text-lg font-bold tracking-wide text-solar-400">
              SolarScan
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
              {t("光伏缺陷检测", "PV Defect Detection")}
            </p>
          </div>
        </div>

        <nav className="mt-4 flex-1 space-y-1 px-3">
          {NAV_ITEMS.map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => setActiveNav(key)}
              className={`sidebar-item group flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                activeNav === key
                  ? "border-l-2 border-solar-400 bg-solar-400/10 text-solar-400"
                  : "border-l-2 border-transparent text-slate-400 hover:border-slate-600 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <Icon className={`h-[18px] w-[18px] ${activeNav === key ? "text-solar-400" : "text-slate-500 group-hover:text-slate-300"}`} />
              {label[lang]}
            </button>
          ))}
        </nav>

        <div className="mx-3 mb-4 space-y-3 rounded-xl border border-white/5 bg-panel-800/60 p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">{t("模型状态", "Model")}</span>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-400">{t("就绪", "Ready")}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">{t("API 连接", "API")}</span>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-400">{t("已连接", "Online")}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">GPU</span>
            <span className="text-xs font-medium text-solar-400">RTX 4090</span>
          </div>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="relative z-10 flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/5 bg-panel-900/60 px-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-panel-800/60 px-3 py-1.5">
              <Search className="h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder={t("搜索检测记录...", "Search detections...")}
                className="w-64 bg-transparent text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-panel-800/60 px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-solar-400/30 hover:text-solar-400"
            >
              <Languages className="h-3.5 w-3.5" />
              {lang === "zh" ? "EN" : "中"}
            </button>

            <button className="relative rounded-lg border border-white/10 bg-panel-800/60 p-2 text-slate-400 transition-colors hover:border-solar-400/30 hover:text-solar-400">
              <Bell className="h-4 w-4" />
              {notifications > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {notifications}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-solar-400 to-orange-600 text-xs font-bold text-panel-900">
                A
              </div>
              <span className="text-sm font-medium text-slate-300">Admin</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Stats Row */}
          <div className="mb-6 grid grid-cols-4 gap-4">
            {[
              {
                icon: Crosshair,
                label: t("总检测数", "Total Inspections"),
                value: "12,847",
                change: "+12.5%",
                up: true,
                accent: "from-solar-400/20 to-solar-500/5",
                iconColor: "text-solar-400",
              },
              {
                icon: AlertTriangle,
                label: t("发现缺陷", "Defects Found"),
                value: "1,293",
                change: "+3.2%",
                up: true,
                accent: "from-red-500/20 to-red-600/5",
                iconColor: "text-red-400",
              },
              {
                icon: Target,
                label: t("平均置信度", "Avg Confidence"),
                value: "87.3%",
                change: "+1.8%",
                up: true,
                accent: "from-emerald-500/20 to-emerald-600/5",
                iconColor: "text-emerald-400",
              },
              {
                icon: Cpu,
                label: t("活跃模型", "Active Models"),
                value: "4",
                change: "0%",
                up: false,
                accent: "from-violet-500/20 to-violet-600/5",
                iconColor: "text-violet-400",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="glass-card group relative overflow-hidden rounded-xl border border-white/5 p-5 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
                    <span
                      className={`flex items-center gap-1 text-xs font-medium ${
                        stat.up ? "text-emerald-400" : "text-slate-500"
                      }`}
                    >
                      <TrendingUp className={`h-3 w-3 ${stat.up ? "" : "opacity-0"}`} />
                      {stat.change}
                    </span>
                  </div>
                  <p className="stat-value mt-3 text-2xl font-bold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Main Detection Panel */}
          <div className="mb-6 grid grid-cols-5 gap-4">
            {/* Left: Image Upload & Preview */}
            <div className="col-span-3 glass-card rounded-xl border border-white/5 p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                  <Scan className="h-4 w-4 text-solar-400" />
                  {t("检测画布", "Detection Canvas")}
                </h2>
                <div className="flex items-center gap-2">
                  <button className="btn-secondary text-xs">
                    <Layers className="h-3.5 w-3.5" />
                    {t("图层", "Layers")}
                  </button>
                  <button className="btn-secondary text-xs">
                    <Activity className="h-3.5 w-3.5" />
                    {t("分析", "Analyze")}
                  </button>
                </div>
              </div>

              <div
                className={`relative flex h-[420px] items-center justify-center overflow-hidden rounded-lg border-2 border-dashed transition-all duration-300 ${
                  isDragging
                    ? "border-solar-400 bg-solar-400/10"
                    : uploadedImage
                    ? "border-white/10 bg-panel-800/40"
                    : "border-white/10 bg-panel-800/20"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {uploadedImage ? (
                  <div className="relative h-full w-full">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="h-full w-full object-contain"
                    />
                    {/* Detection boxes overlay */}
                    {filteredDetections.map((det) => (
                      <div
                        key={det.id}
                        className="detection-box absolute"
                        style={{
                          left: `${(det.bbox[0] / 640) * 100}%`,
                          top: `${(det.bbox[1] / 480) * 100}%`,
                          width: `${((det.bbox[2] - det.bbox[0]) / 640) * 100}%`,
                          height: `${((det.bbox[3] - det.bbox[1]) / 480) * 100}%`,
                          borderColor: det.color,
                          boxShadow: `0 0 8px ${det.color}40, inset 0 0 8px ${det.color}10`,
                        }}
                      >
                        <div
                          className="detection-label"
                          style={{ backgroundColor: det.color }}
                        >
                          {DEFECT_LABELS[det.type]?.[lang] || det.type}{" "}
                          {(det.confidence * 100).toFixed(0)}%
                        </div>
                      </div>
                    ))}
                    <div className="scan-line" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-panel-800/60">
                      <Upload className="h-8 w-8 text-slate-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-300">
                        {t("拖拽图片到此处上传", "Drop image here to upload")}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {t("支持 JPG / PNG / TIF 格式", "Supports JPG / PNG / TIF")}
                      </p>
                    </div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-primary mt-2 text-sm"
                    >
                      <FileImage className="h-4 w-4" />
                      {t("选择文件", "Select File")}
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileSelect}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right: Detection Results */}
            <div className="col-span-2 flex flex-col gap-4">
              {/* Results Table */}
              <div className="glass-card flex-1 rounded-xl border border-white/5 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                    <BarChart3 className="h-4 w-4 text-solar-400" />
                    {t("检测结果", "Detection Results")}
                  </h2>
                  <span className="badge bg-solar-400/15 text-solar-400">
                    {filteredDetections.length} {t("项", "items")}
                  </span>
                </div>

                <div className="space-y-2">
                  {filteredDetections.map((det) => (
                    <div
                      key={det.id}
                      className="glass-card-hover flex items-center justify-between rounded-lg border border-white/5 px-4 py-3 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: det.color, boxShadow: `0 0 8px ${det.color}60` }}
                        />
                        <div>
                          <p className="text-sm font-medium text-slate-200">
                            {DEFECT_LABELS[det.type]?.[lang] || det.type}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            [{det.bbox[0]},{det.bbox[1]}]-[{det.bbox[2]},{det.bbox[3]}]
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-panel-800">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${det.confidence * 100}%`,
                              backgroundColor: det.color,
                            }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-300">
                          {(det.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Confidence Distribution Placeholder */}
                <div className="mt-4 rounded-lg border border-white/5 bg-panel-800/40 p-4">
                  <p className="mb-3 text-xs font-medium text-slate-400">
                    {t("置信度分布", "Confidence Distribution")}
                  </p>
                  <div className="flex h-24 items-end gap-1.5">
                    {[0.3, 0.5, 0.8, 1.0, 0.9, 0.6, 0.4, 0.7, 0.95, 0.55, 0.75, 0.85].map(
                      (v, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t transition-all duration-500 hover:opacity-80"
                          style={{
                            height: `${v * 100}%`,
                            background: `linear-gradient(to top, ${DEFECT_COLORS.crack}20, ${DEFECT_COLORS.crack})`,
                            opacity: v * 0.7 + 0.3,
                          }}
                        />
                      )
                    )}
                  </div>
                  <div className="mt-2 flex justify-between text-[10px] text-slate-600">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Recent History */}
          <div className="glass-card rounded-xl border border-white/5 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <History className="h-4 w-4 text-solar-400" />
                {t("近期检测记录", "Recent Detection History")}
              </h2>
              <button className="btn-secondary text-xs">
                {t("查看全部", "View All")}
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-wider text-slate-500">
                      {t("文件名", "Filename")}
                    </th>
                    <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-wider text-slate-500">
                      {t("缺陷类型", "Defect Type")}
                    </th>
                    <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-wider text-slate-500">
                      {t("置信度", "Confidence")}
                    </th>
                    <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-wider text-slate-500">
                      {t("时间", "Time")}
                    </th>
                    <th className="pb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
                      {t("状态", "Status")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_HISTORY.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <FileImage className="h-4 w-4 text-slate-500" />
                          <span className="font-medium text-slate-300">{row.filename}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{
                              backgroundColor: DEFECT_COLORS[row.type],
                              boxShadow: `0 0 6px ${DEFECT_COLORS[row.type]}60`,
                            }}
                          />
                          <span className="text-slate-300">
                            {DEFECT_LABELS[row.type]?.[lang] || row.type}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-12 overflow-hidden rounded-full bg-panel-800">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${row.confidence * 100}%`,
                                backgroundColor:
                                  row.confidence > 0.9
                                    ? "#22c55e"
                                    : row.confidence > 0.7
                                    ? "#eab308"
                                    : "#ef4444",
                              }}
                            />
                          </div>
                          <span className="text-xs text-slate-400">
                            {(row.confidence * 100).toFixed(1)}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-xs text-slate-500">{row.time}</td>
                      <td className="py-3">
                        {row.status === "confirmed" && (
                          <span className="badge bg-emerald-500/15 text-emerald-400">
                            <CheckCircle2 className="h-3 w-3" />
                            {t("已确认", "Confirmed")}
                          </span>
                        )}
                        {row.status === "pending" && (
                          <span className="badge bg-yellow-500/15 text-yellow-400">
                            <AlertTriangle className="h-3 w-3" />
                            {t("待处理", "Pending")}
                          </span>
                        )}
                        {row.status === "review" && (
                          <span className="badge bg-blue-500/15 text-blue-400">
                            <Eye className="h-3 w-3" />
                            {t("审核中", "Review")}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* ===== RIGHT SETTINGS PANEL ===== */}
      <aside
        className={`relative z-10 shrink-0 border-l border-white/5 bg-panel-900/80 backdrop-blur-xl transition-all duration-300 ${
          rightPanelOpen ? "w-72" : "w-0 overflow-hidden"
        }`}
      >
        <button
          onClick={() => setRightPanelOpen(!rightPanelOpen)}
          className="absolute -left-9 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-l-lg border border-white/10 border-r-0 bg-panel-800/80 text-slate-400 transition-colors hover:text-solar-400"
        >
          {rightPanelOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>

        <div className="flex h-full flex-col p-5">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-solar-400" />
            <h2 className="text-sm font-semibold text-slate-200">
              {t("检测参数", "Detection Params")}
            </h2>
          </div>

          {/* Image Type */}
          <div className="mb-5">
            <label className="mb-2 block text-xs font-medium text-slate-400">
              {t("图像类型", "Image Type")}
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { key: "visible" as ImageType, icon: Eye, label: t("可见光", "VIS") },
                  { key: "el" as ImageType, icon: Zap, label: "EL" },
                  { key: "thermo" as ImageType, icon: Thermometer, label: t("热成像", "THERM") },
                ] as const
              ).map(({ key, icon: Icon, label }) => (
                <button
                  key={key}
                  onClick={() => setImageType(key)}
                  className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-2.5 text-xs font-medium transition-all duration-200 ${
                    imageType === key
                      ? "border-solar-400/50 bg-solar-400/10 text-solar-400"
                      : "border-white/5 bg-panel-800/40 text-slate-500 hover:border-white/10 hover:text-slate-300"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Task Type */}
          <div className="mb-5">
            <label className="mb-2 block text-xs font-medium text-slate-400">
              {t("任务类型", "Task Type")}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { key: "detection" as TaskType, icon: Target, label: t("目标检测", "Detection") },
                  { key: "segmentation" as TaskType, icon: Grid3x3, label: t("语义分割", "Segmentation") },
                ] as const
              ).map(({ key, icon: Icon, label }) => (
                <button
                  key={key}
                  onClick={() => setTaskType(key)}
                  className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-200 ${
                    taskType === key
                      ? "border-solar-400/50 bg-solar-400/10 text-solar-400"
                      : "border-white/5 bg-panel-800/40 text-slate-500 hover:border-white/10 hover:text-slate-300"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Model Selector */}
          <div className="mb-5">
            <label className="mb-2 block text-xs font-medium text-slate-400">
              {t("检测模型", "Model")}
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-panel-800/60 px-3 py-2 text-sm text-slate-300 outline-none transition-colors focus:border-solar-400/50"
            >
              <option value="yolov8-EL-v3">YOLOv8-EL-v3</option>
              <option value="yolov8-VIS-v2">YOLOv8-VIS-v2</option>
              <option value="yolov8-THERM-v1">YOLOv8-THERM-v1</option>
              <option value="sam-EL-v1">SAM-EL-v1</option>
            </select>
          </div>

          {/* Confidence Threshold */}
          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-400">
                {t("置信度阈值", "Confidence")}
              </label>
              <span className="text-xs font-semibold text-solar-400">
                {confidenceThreshold.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(parseFloat(e.target.value))}
              className="range-slider w-full"
            />
          </div>

          {/* IOU Threshold */}
          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-400">
                {t("IOU 阈值", "IOU Threshold")}
              </label>
              <span className="text-xs font-semibold text-solar-400">
                {iouThreshold.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={iouThreshold}
              onChange={(e) => setIouThreshold(parseFloat(e.target.value))}
              className="range-slider w-full"
            />
          </div>

          {/* Preprocessing Toggles */}
          <div className="mb-5">
            <label className="mb-3 block text-xs font-medium text-slate-400">
              {t("图像预处理", "Preprocessing")}
            </label>
            <div className="space-y-2.5">
              {[
                {
                  label: t("伪彩色映射", "Pseudo Color"),
                  state: pseudoColor,
                  setter: setPseudoColor,
                  icon: Palette,
                },
                {
                  label: t("旋转校正", "Rotate Correction"),
                  state: rotateCorrection,
                  setter: setRotateCorrection,
                  icon: RotateCcw,
                },
                {
                  label: t("梯形校正", "Keystone Correction"),
                  state: keystoneCorrection,
                  setter: setKeystoneCorrection,
                  icon: Shield,
                },
              ].map(({ label, state, setter, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-lg border border-white/5 bg-panel-800/30 px-3 py-2"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 text-slate-500" />
                    <span className="text-xs text-slate-300">{label}</span>
                  </div>
                  <button
                    onClick={() => setter(!state)}
                    className="transition-colors duration-200"
                  >
                    {state ? (
                      <ToggleRight className="h-5 w-5 text-solar-400" />
                    ) : (
                      <ToggleLeft className="h-5 w-5 text-slate-600" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Export Button */}
          <button className="btn-primary w-full justify-center gap-2 text-sm">
            <Download className="h-4 w-4" />
            {t("导出报告", "Export Report")}
          </button>
        </div>
      </aside>
    </div>
  );
}
