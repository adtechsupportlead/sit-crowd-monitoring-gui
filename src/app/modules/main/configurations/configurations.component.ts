import { Component, OnInit } from '@angular/core';
import { AppService } from 'src/app/app.service';
import { ConfigurationsService } from './configurations.service';
import { NzNotificationModule, NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { takeUntil } from 'rxjs/operators';
import { BasicComponent } from 'src/app/templates/basic-component.template';
import { groupBy } from 'rxjs/operators';

export class CountConfig{
  tagId: number;
  zone: number;
  uri: string;
  fmThreshold: number;
  capacity: number;
}

@Component({
  selector: 'app-configurations',
  templateUrl: './configurations.component.html',
  styleUrls: ['./configurations.component.scss']
})

export class ConfigurationsComponent extends BasicComponent implements OnInit {
  id: any = "tab1";
  countConfigs: CountConfig[];
  updatedcountConfigs: CountConfig[]=[];
  smartSensorData: any[];
  table = [];
  filteredtable: any[];
  groupedSensorsData: { zone: number, sensors: any[] }[] = [];
  sensor1: any;
  selectedArea: any = 123; 
  edit: boolean = false;
  edit2: boolean = false;
  sensor2: any;
  selectedArea2: any = 115;
  capacity1: number = 0;
  capacity2: number = 0;
  disablesmart1: boolean = true;
  disablesmart2: boolean = true;
  constructor(
    public service: ConfigurationsService,
    toast: NzNotificationService,
    dialog: NzModalService,
    appservice: AppService
  ){
    super(toast,dialog,appservice);
  }

  ngOnInit(): void {
    this.getPeopleCountingCameraValues();
    this.getSmartSensorsValues();
  }

  tabClick(ids: any) {
    this.id = ids;
  }

  async saveTableData(tabledata) {
    if(tabledata.capacity > tabledata.fmThreshold){
      tabledata.editing = false;
      const zoneMapping1 = {
        'Campus Heart Forum' : 0,
        'Main Entrance' : 1,
        'Drop Off': 2,
      };
    
      const mappedZone = zoneMapping1[tabledata.zone];
      if (mappedZone !== undefined) {
        const originalData = this.countConfigs.find(item => item.tagId === tabledata.tagId); 
        if (originalData && originalData.capacity !== tabledata.capacity) {
            tabledata.isEnabled = false;
        }
      const modifiedObject1 = {
        ...tabledata,
        zone: mappedZone
      };
        try {
          const res = await this.service.updatetPeopleCountingCameraValues(modifiedObject1).toPromise();
          this.getPeopleCountingCameraValues();
          this.showSuccess('Succesfully updated Configurations', 'Configuration Table');
        } catch (err) {
          this.showError('Unable to update Data', 'Configuration Table');
        }
      }else {
        console.error('Zone not found in mapping:', tabledata.zone);
      }
    }else{
      this.showError('FM Defined Threshold should not exceed Holding Capacity', 'Configuration Table');
    }
  }

  async saveTableDatatab2() {
    this.edit = false;
    const selectedSensor = this.sensor1.find(sensors => sensors.tagId === parseInt(this.selectedArea));
    selectedSensor.capacity = this.capacity1;
    selectedSensor.isEnabled = true;
    console.log(selectedSensor);
    try {
      const res = await this.service.updatetSmartSensorsValues(selectedSensor).toPromise();
      this.showSuccess('Succesfully updated Configurations', 'Configuration Table');
    } catch (err) {
      this.showError('Unable to update Data', 'Configuration Smart Sensor table');
    }
   }

   async saveTableDatatab22() {
    this.edit2 = false;
    const selectedSensor2 = this.sensor2.find(sensors => sensors.tagId === parseInt(this.selectedArea2));
    selectedSensor2.capacity= this.capacity2;
    selectedSensor2.isEnabled = true;
    try {
      const res = await this.service.updatetSmartSensorsValues(selectedSensor2).toPromise();
      this.getSmartSensorsValues();
      this.showSuccess('Succesfully updated Configurations', 'Configuration Table');
    } catch (err) {
      this.showError('Unable to update Data', 'Configuration Smart Sensor table');
    }
   }

   getCapacity() {
    const selectedSensor = this.sensor1.find(sensors => sensors.tagId === parseInt(this.selectedArea));
    if (selectedSensor) {
      this.capacity1 = selectedSensor.capacity;
      this.disablesmart1 = selectedSensor.isEnabled;
      return selectedSensor.capacity;
    } else {
      return 'N/A';
    }
  }
  
  getCapacity2() {
      const selectedSensor2 = this.sensor2.find(sensors => sensors.tagId === parseInt(this.selectedArea2));
      if(selectedSensor2){
        this.capacity2 =  selectedSensor2.capacity;
        this.disablesmart2 = selectedSensor2.isEnabled;
        return selectedSensor2.capacity;
      } else {
        return 'N/A';
      }
    }

  getPeopleCountingCameraValues() {
    this.table = [];
    this.service.getPeopleCountingCameraValues().pipe(takeUntil(this.destroy$)).subscribe(
      res => {
        this.countConfigs = res;
        for(let i = 0; i < Object.keys(res).length; i++){
          const zoneMapping = {
            0: 'Campus Heart Forum',
            1: 'Main Entrance',
            2: 'Drop Off',
          };
          const mappedZone = zoneMapping[res[i].zone] || 'unknown zone';
          const modifiedObject = {
            ...res[i],
            zone: mappedZone,
          };
          this.table.push(modifiedObject);
        }
      },
      err => {
        this.showError('Unable to retrieve counting configurations');
      }
    )
  }

  getSmartSensorsValues() {
    this.service.getSmartSensorsValues().pipe(takeUntil(this.destroy$)).subscribe(
      res => {
        this.smartSensorData =res;
        const selectedSensors = res.find(response => response.zone === 3);
        const selectedSensors3 = res.find(response => response.zone === 4);
        this.sensor1=selectedSensors.sensors;
        this.sensor2=selectedSensors3.sensors;
      },
      err => {
        this.showError('Unable to retrieve Smart Sensor Configurations');
      }
    )
  }
}

