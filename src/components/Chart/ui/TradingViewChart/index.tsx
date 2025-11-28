import { useEffect, useRef } from "react";

export function TradingViewChart(props: TradingViewChartProps) {
  const container = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<TradingViewWidgetInstance | null>(null);

  useEffect(() => {
    if (!container.current) return;

    if (widgetRef.current) {
      container.current.innerHTML = "";
      widgetRef.current = null;
    }

    const scriptId = "tradingview-widget-script";

    function createWidget() {
      if (!container.current || !window.TradingView) return;

      widgetRef.current = new window.TradingView.widget({
        container_id: container.current.id,
        autosize: true,
        interval: props.activeTimeframe,
        timezone: "Etc/UTC",
        theme: "dark",
        style: 1,
        locale: "en",
        enable_publishing: false,
        hide_side_toolbar: true,
        hide_top_toolbar: true,
        details: false,
        hotlist: false,
        calendar: false,
        studies: [],
        symbol: "",
        toolbar_bg: "transparent",
        withdateranges: false,
        allow_symbol_change: false,
        save_image: false,
        hide_legend: true,
        hide_last_na_study_output: true,
        overrides: {
          "mainSeriesProperties.style": 1,
          "paneProperties.background": "#0F0F0F",
          "paneProperties.vertGridProperties.color":
            "rgba(242, 242, 242, 0.06)",
          "paneProperties.horzGridProperties.color":
            "rgba(242, 242, 242, 0.06)",
          "scalesProperties.textColor": "#6a6d78",
          "mainSeriesProperties.candleStyle.upColor": "#22ab94",
          "mainSeriesProperties.candleStyle.downColor": "#f7525f",
          "mainSeriesProperties.candleStyle.borderUpColor": "#22ab94",
          "mainSeriesProperties.candleStyle.borderDownColor": "#f7525f",
          "mainSeriesProperties.candleStyle.wickUpColor": "#22ab94",
          "mainSeriesProperties.candleStyle.wickDownColor": "#f7525f",
          "watermark.color": "transparent",
          "headerWidget.background": "transparent",
          "headerWidget.borderColor": "transparent",
          "paneProperties.topMargin": 5,
          "paneProperties.bottomMargin": 5,
        },
        chartOnly: true,
      });
    }

    if (!window.TradingView) {
      if (!document.getElementById(scriptId)) {
        const script = document.createElement("script");
        script.id = scriptId;
        script.src = "https://s3.tradingview.com/tv.js";
        script.async = true;
        script.onload = () => {
          createWidget();
        };
        document.head.appendChild(script);
      } else {
        const checkInterval = setInterval(() => {
          if (window.TradingView) {
            clearInterval(checkInterval);
            createWidget();
          }
        }, 100);
      }
    } else {
      createWidget();
    }
  }, [props.activeTimeframe]);

  return (
    <div
      id="tradingview-widget"
      className="tradingview-widget-container"
      ref={container}
      style={{ width: "100%", height: "300px" }}
    />
  );
}
