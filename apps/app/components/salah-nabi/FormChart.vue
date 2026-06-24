<template>
  <div class="grid grid-cols-2 gap-3 mb-3">
    <Doughnut
      :chart-options="chartOptions"
      :chart-data="chartData"
      :plugins="plugins"
      :height="200"
    />

    <div class="col-span-1 flex flex-col justify-center">
      <!-- loop over labels: add square refers to label color and display the label -->
      <div
        v-for="(label, index) in labels"
        :key="label"
        class="flex items-center gap-x-1 rounded-lg mb-2"
      >
        <div
          class="w-[15px] h-[15px] rounded-sm"
          :style="'background-color: ' + bgColors[index]"
        />

        <div class="text-sm">{{ label }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { Doughnut } from "vue-chartjs/legacy";

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  ArcElement,
  CategoryScale,
} from "chart.js";

ChartJS.register(Title, Tooltip, ArcElement, CategoryScale);

export default {
  components: { Doughnut },

  props: {
    labels: { type: Array, default: () => [] },
    values: { type: Array, default: () => [] },
  },

  data: () => ({
    bgColors: [
      "#0d9488",
      "#0891b2",
      "#0284c7",
      "#2563eb",
      "#4f46e5",
      "#059669",
    ],

    chartOptions: {
      responsive: true,
      maintainAspectRatio: false,
      // cutout: "70%",
    },

    plugins: [
      {
        afterDraw: (chart) => {
          const ctx = chart.canvas.getContext("2d");
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = `bold 12px 'Baloo Bhaijaan 2'`;
          ctx.fillStyle = "white"; // Set text color to white

          chart.data.datasets.forEach((dataset, i) => {
            const meta = chart.getDatasetMeta(i);
            meta.data.forEach((bar, index) => {
              const data = dataset.data[index];
              const centerPoint = bar.getCenterPoint();
              ctx.fillText(data, centerPoint.x, centerPoint.y);
            });
          });
        },
      },
    ],
  }),

  computed: {
    chartData() {
      return {
        labels: this.labels,

        datasets: [
          {
            backgroundColor: this.bgColors,
            borderWidth: 1,
            data: this.values,
          },
        ],
      };
    },
  },
};
</script>
