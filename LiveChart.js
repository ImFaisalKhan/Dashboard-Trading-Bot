import React, { useEffect, useRef } from 'react';

function LiveChart() {
    const container = useRef();

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js';
        script.type = 'text/javascript';
        script.async = true;
        script.innerHTML = JSON.stringify({
            "symbols": [
                ["USD/INR", "FX_IDC:USDINR"],
                ["EUR/USD", "FX:EURUSD"],
                ["BTC/USD", "COINBASE:BTCUSD"]
            ],
            "chartOnly": false,
            "width": "100%",
            "height": "400",
            "locale": "en",
            "colorTheme": "light",
            "autosize": true,
            "showVolume": true,
            "scalePosition": "right",
            "scaleMode": "Normal",
            "fontFamily": "Arial",
            "fontSize": "12",
            "noTimeScale": false,
            "valuesTracking": "1",
            "changeMode": "price-and-percent",
            "chartType": "candlesticks",
            "container_id": "tradingview_chart"
        });

        container.current.innerHTML = ''; // clear if re-render
        container.current.appendChild(script);
    }, []);

    return (
        <div className="live-chart" ref={container}>
            {/* Chart will load here */}
        </div>
    );
}

export default LiveChart;
