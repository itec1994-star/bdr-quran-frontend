<template>
  <div class="mb-4">
    <Doughnut
      :chart-options="chartOptions"
      :chart-data="chartData"
      :chart-id="chartId"
      :dataset-id-key="datasetIdKey"
      :plugins="plugins"
      :css-classes="cssClasses"
      :styles="styles"
      :width="width"
      :height="height"
    />

    <div class="flex justify-center flex-wrap gap-x-2">
      <div
        v-for="(label, index) in labels"
        :key="label"
        class="flex gap-x-1 items-center text-sm"
      >
        <div
          class="w-2 h-2"
          :style="`background-color: ${colors[index]};`"
        ></div>

        <span :style="`color: ${colors[index]}`"> {{ items[index] }} </span>
        {{ label }}
      </div>
    </div>
  </div>
</template>

<script>
import { Doughnut } from "vue-chartjs/legacy";
import ChartDataLabels from "chartjs-plugin-datalabels";

import { Chart as ChartJS, ArcElement, CategoryScale } from "chart.js";

ChartJS.register(CategoryScale, ArcElement, ChartDataLabels);

export default {
  name: "DoughnutChart",
  components: { Doughnut },
  props: {
    chartId: {
      type: String,
      default: "doughnut-chart",
    },
    datasetIdKey: {
      type: String,
      default: "label",
    },
    width: {
      type: Number,
      default: 400,
    },
    height: {
      type: Number,
      default: 200,
    },
    cssClasses: {
      default: "",
      type: String,
    },
    styles: {
      type: Object,
      default: () => {},
    },

    colors: {
      type: Array,
      default: () => ["#ec4899", "#3b82f6", "#34d399"],
    },

    labels: {
      type: Array,
      default: () => [],
    },

    items: {
      type: Array,
      default: () => [],
    },

    plugins: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      chartOptions: {
        cutout: "70%",
        borderWidth: 1,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          // Change options for ALL labels of THIS CHART
          datalabels: {
            color: "#fff",
            labels: {
              font: {
                weight: "bold",
                family: "Baloo Bhaijaan 2",
              },
            },
          },
        },
      },
    };
  },

  computed: {
    chartData() {
      return {
        labels: this.labels,
        datasets: [
          {
            backgroundColor: this.colors,
            data: this.items,
          },
        ],
      };
    },
  },
};
</script>
