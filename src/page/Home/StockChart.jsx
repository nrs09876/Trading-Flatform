import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Button } from "@/components/ui/button";

const timeSeries = [{ label: "1Day" }, { label: "1Week" }, { label: "1Month" }];

const StockChart = () => {
  const [activeLabel, setActiveLabel] = useState("1Day");

  const series = [
    {
      name: "Bitcoin Price",
      data: [
        [1768806152448, 92535.42],
        [1768809669062, 92766.65],
        [1768813360922, 93242.69],
        [1768816979176, 92934.02],
        [1768820449490, 92997.86],
        [1768824214961, 93052.24],
        [1768827829889, 92992.63],
        [1768831281768, 92971.59],
        [1768834865245, 92762.5],
        [1768838485390, 92989.43],
        [1768842174707, 93252.35],
        [1768845641722, 93183.62],
        [1768849438610, 93034.38],
        [1768852937410, 93044.67],
        [1768856507388, 93176.96],
        [1768860098785, 92951.52],
        [1768863682629, 92565.4],
        [1768867342746, 92558.76],
        [1768870815128, 92658.18],
        [1768874489301, 92755.65],
      ],
    },
  ];

  const options = {
    chart: {
      id: "area-datetime",
      type: "area",
      height: 450,
      background: "#0f172a",
      zoom: {
        autoScaleYaxis: true,
      },

      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true,
        },
      },
    },

    theme: {
      mode: "dark",
    },

    dataLabels: {
      enabled: false,
    },

    xaxis: {
      type: "datetime",
      tickAmount: 6,
      labels: {
        style: {
          colors: "#9ca3af",
        },
      },
    },

    yaxis: {
      labels: {
        style: {
          colors: "#9ca3af",
        },
        formatter: function (value) {
          return "$" + value.toFixed(0);
        },
      },
    },

    colors: ["#758AA2"],

    stroke: {
      curve: "smooth",
      width: 2,
    },

    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.6,
        opacityTo: 0.1,
        stops: [0, 100],
      },
    },

    tooltip: {
      theme: "dark",
      x: {
        format: "dd MMM yyyy HH:mm",
      },
    },

    grid: {
      borderColor: "#334155",
      strokeDashArray: 4,
    },
  };

  return (
    <div className="w-full">
      <div className="space-x-3 mb-6">
        {timeSeries.map((item) => (
          <Button
            key={item.label}
            variant={activeLabel === item.label ? "default" : "outline"}
            onClick={() => setActiveLabel(item.label)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      <ReactApexChart
        options={options}
        series={series}
        type="area"
        height={450}
      />
    </div>
  );
};

export default StockChart;
