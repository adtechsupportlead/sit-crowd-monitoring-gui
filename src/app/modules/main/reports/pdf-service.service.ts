import { Injectable } from '@angular/core';
import * as pdfMake from 'pdfmake/build/pdfmake';
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
import * as Papa from 'papaparse';

pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Injectable({
  providedIn: 'root'
})
export class PdfServiceService {

  constructor() { }
  generatePdf(csvData: string): void {
    const data = Papa.parse(csvData, { header: true }).data;

    const content = {
      content: [
        { text: 'Your Report', style: 'header' },
        this.createTable(data),
        { text: 'Graph', style: 'subheader' },
        this.createChart(),
      ],
      styles: {
        header: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] },
        subheader: { fontSize: 16, bold: true, margin: [0, 10, 0, 5] },
        tableHeader: { bold: true, fontSize: 13, color: 'black' },
      },
    };

    pdfMake.createPdf(content).open();
  }

  createTable(data: any[]): any {
    return {
      table: {
        headerRows: 1,
        body: [Object.keys(data[0])].concat(data.map(Object.values)),
        widths: ['*', '*', '*'],
        bodyStyles: { fontSize: 10 },
        headerStyles: { fillColor: '#f3f3f3' },
      },
    };
  }

  createChart(): any {
    const chartData = {
      type: 'bar',
      data: {
        labels: ['Label 1', 'Label 2', 'Label 3'],
        datasets: [
          {
            label: 'Chart Data',
            data: [10, 20, 30],
            backgroundColor: ['#ff6384', '#36a2eb', '#ffce56'],
          },
        ],
      },
    };

    const chartCanvas = document.createElement('canvas');
    const ctx = chartCanvas.getContext('2d');

   // new Chart(ctx, chartData);

    return { image: chartCanvas.toDataURL('image/png'), width: 400 };
  }
}
