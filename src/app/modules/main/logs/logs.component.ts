import { Component, OnInit ,ViewChild, ChangeDetectorRef, AfterViewInit} from '@angular/core';
import { formatDate } from '@angular/common';
import { BasicComponent } from 'src/app/templates/basic-component.template';
import { LogsService } from './logs.service';
import { NzNotificationModule, NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { AppService } from 'src/app/app.service';
import { takeUntil } from 'rxjs/operators';
import { FormBuilder, FormGroup } from '@angular/forms';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Subject } from 'rxjs';


@Component({
  selector: 'app-logs',
  templateUrl: './logs.component.html',
  styleUrls: ['./logs.component.scss']
})
export class LogsComponent extends BasicComponent implements OnInit {

  table = [];
  private readonly mock = false;
  dataLoaded = false;
  selectedBlock: string = 'all';
  selectedLevel: string = 'all';
  filteredtable: any[];
  logstabledata: any;
  isVisible: boolean = false;
  visible:boolean = false;
  public radioButtonReactiveForm: FormGroup;
  currentDate = new Date();
  selectedToDate: any = formatDate(this.currentDate, 'yyyy-MM', 'en-US');
  selectedFromDate: any = formatDate(this.currentDate, 'yyyy-MM-dd', 'en-US');
  radioValue: any;
  fromDate = null;
  toDate = null;
  pageNumber: number =1;
  itemsPerPage: number = 10;
  totalItems: number;
  public list1: any = ["CSV", "PDF"];
  isDownload: boolean = false;
 
  constructor(
    public service: LogsService,
    toast: NzNotificationService,
    dialog: NzModalService,
    appService: AppService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder
  ) { super(toast,dialog,appService)}

  ngOnInit(): void {
    this.radioButtonReactiveForm = this.fb.group({
      radioStatus: ["CSV"],
    }); 
      this.getLogsTableData();
      this. updateFilteredTable(); 
   
  }

  ngAfterViewInit(): void {
    this.cdr.detectChanges();
    if (this.dataLoaded) {
      this.updateFilteredTable();
      this.setLoading(false);
    }
  }

  updateFilteredTable() {
    this.filteredtable = this.table.filter((item) =>
        item && 
        (this.selectedBlock === 'all' || item.area === this.selectedBlock) &&
        (this.selectedLevel === 'all' || item.configurationtype === this.selectedLevel)
    );
    this.totalItems = this.filteredtable.length;
    console.log(this.filteredtable);
}

previousPage() {
  if (this.pageNumber > 1) {
    this.pageNumber--;
    this.updateFilteredTable();
  }
}

nextPage() {
  const maxPage = Math.ceil(this.totalItems / this.itemsPerPage);
  if (this.pageNumber < maxPage) {
    this.pageNumber++;
  }    
  this.updateFilteredTable();
} 

getMaxPage(): number {
  return Math.ceil(this.totalItems / this.itemsPerPage);
  
}

onChangFromDate(result: Date): void {
  if(result != null){
    this.fromDate = result.toISOString().split('T')[0];
  }
  this.table=[];
  this.getLogsTableData();
}

onChangeToDate(result: Date): void {
  if(result != null){
  this.toDate = result.toISOString().split('T')[0];
  }
  this.table=[];
  this.getLogsTableData();
}

  getLogsTableData() {
    const fromDateToSend = this.fromDate ? this.fromDate : 'null';
    const toDateToSend = this.toDate ? this.toDate : 'null';
    this.service.getLogsTableData().pipe(takeUntil(this.destroy$)).subscribe(
      res  => { 
        this.logstabledata = res;
        for(let i = 0; i <= Object.keys(res).length-1; i++){
          this.table.push(res[i]);
        }
        this.dataLoaded = true;
        this.setLoading(false);
        if (this.dataLoaded) {
          this.ngAfterViewInit();
        }
      },
      err => {
        this.showError('Unable to retrieve Logs table Data', 'Logs table');
      }
    )
  }

  get uniqueBlocks(): string[] {
    return Array.from(new Set(this.table.map(item => item?.area)));
  }
  get uniqueLevels(): string[] {
    return Array.from(new Set(this.table.map(item => item?.configurationtype)));
  }

  handleOk(): void {
    this.isVisible = false;
    this.saveDataInCSV(
      "Logs_Details",
      this.radioButtonReactiveForm.value.radioStatus
    );
  }

  handleCancel(): void {
    this.isVisible = false;
  }
  radioChange(Form: any) {
    this.radioValue = Form.value.radioStatus;
  }

  public async saveDataInCSV(name: string, type: string) {
    if (type == "CSV") {
      let csvContent = this.service.exportCSVOrPDF(this.filteredtable);
      var hiddenElement = document.createElement("a");
      hiddenElement.href =
        "data:text/csv;charset=utf-8," + encodeURI(csvContent);
      hiddenElement.target = "_blank";
      hiddenElement.download = name + ".csv";
      hiddenElement.click();
    } else {
      this.downloadPdf(this.filteredtable);
    }
    this.isVisible = false;

  }

  downloadPdf(data) {
    let row=[];
    console.log(data); 
    data.forEach(element => {
        let formattedTime = formatDate(element.time, 'dd-MM-yyyy HH:mm:ss', 'en-US');
        let subModule = element.subModule ? element.subModule : '-';
        row.push([element.username,element.area, subModule, element.configurationtype,element.updatedvalue,formattedTime]);
      });
    const doc = new jsPDF();
    autoTable(doc, {
      headStyles: {
        fillColor: [63, 81, 181],
        textColor: [255, 255, 255]
      },
      head: [['User Name', 'Area', 'Sub Location', 'Configuration Type','Updated Value','Time']],
      body: row,
         styles: { fontSize: 7, halign: "left" },
     margin: { top: 20 },
    })
    doc.save("logs.pdf");

  }

  buttonclickCSVPDF() {
    this.isVisible = true;
  }

}
