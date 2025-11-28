interface TradingViewChartProps {
  activeTimeframe: string;
}

interface TradingViewWidgetOptions {
  container_id: string;
  autosize: boolean;
  interval: string;
  timezone: string;
  theme: string;
  style: number;
  locale: string;
  enable_publishing: boolean;
  hide_side_toolbar: boolean;
  hide_top_toolbar: boolean;
  details: boolean;
  hotlist: boolean;
  calendar: boolean;
  studies: string[];
  symbol: string;
  toolbar_bg: string;
  withdateranges: boolean;
  allow_symbol_change: boolean;
  save_image: boolean;
  hide_legend: boolean;
  hide_last_na_study_output: boolean;
  overrides: Record<string, string | number>;
  chartOnly: boolean;
}

interface TradingViewWidget {
  new (options: TradingViewWidgetOptions): TradingViewWidgetInstance;
}

interface TradingViewWidgetInstance {}
