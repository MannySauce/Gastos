declare module 'react-native-chart-kit' {
    import { Component } from 'react';
    import { ViewStyle } from 'react-native';
  
    export interface PieChartProps {
      data: Array<{
        name: string;
        population: number;
        color: string;
        legendFontColor: string;
        legendFontSize: number;
      }>;
      width: number;
      height: number;
      accessor: string;
      backgroundColor?: string;
      paddingLeft?: string;
      center?: [number, number];
      absolute?: boolean;
      chartConfig?: object;
      style?: ViewStyle;
    }
  
    export class PieChart extends Component<PieChartProps> {}
  }