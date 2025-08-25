// Angular imports
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StatisticsService } from './dashboard.service';
import { CustomCurrencyPipe } from './custom-currency.pipe';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ColorHelper } from '@swimlane/ngx-charts';


// Import của dự án
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SharedModule, NgxChartsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})


/**
 * Component Dashboard - Trang tổng quan hệ thống
 * Hiển thị các thống kê, biểu đồ doanh thu và dữ liệu tổng quan
 */
export default class DashboardComponent implements OnInit {

  // Dữ liệu và cấu hình
  sales: any[] = []; // Lưu dữ liệu trả về từ API
  selectedMonth: number = new Date().getMonth() + 1; // Mặc định là tháng hiện tại
  selectedYear: number = new Date().getFullYear();   // Mặc định là năm hiện tại
  monthlySales: any[] = [];
  chartData: any[] = [];
  
  // Thống kê tổng quan
  stats = {
    productCount: 0,    // Số lượng sản phẩm
    userCount: 0,       // Số lượng người dùng
    categoryCount: 0,   // Số lượng danh mục
  };

  // Cấu hình biểu đồ doanh thu theo ngày
  salesData: any[] = [];
  view: [number, number] = [700, 400]; // Kích thước biểu đồ

  // Cấu hình biểu đồ doanh thu theo tháng
  showXAxis = true;
  showYAxis = true;
  gradient = false;
  showLegend = false;
  showXAxisLabel = true;
  xAxisLabel = 'Ngày';
  showYAxisLabel = true;
  yAxisLabel = 'Doanh thu theo ngày';
  colorScheme = 'cool';

  // Cấu hình biểu đồ doanh thu theo năm
  salesData1: any[] = [];
  view1: [number, number] = [700, 400]; // Kích thước biểu đồ

  
  showXAxis1 = true;
  showYAxis1 = true;
  gradient1 = false;
  showLegend1 = false;
  showXAxisLabel1 = true;
  xAxisLabel1 = 'Tháng';
  showYAxisLabel1 = true;
  yAxisLabel1 = 'Doanh thu theo tháng';
  colorScheme1 = 'vivid';

  constructor(private statisticsService: StatisticsService, private http: HttpClient) { }

  /**
   * Khởi tạo component và load dữ liệu thống kê
   */
  ngOnInit() {
    setTimeout(() => {
      // this.initMapChart();
      // this.initLineChart();
    }, 500);

    const currentMonth = new Date().getMonth() ;

    // Load dữ liệu doanh thu theo tháng hiện tại
    this.statisticsService.getMonthlySales(currentMonth).subscribe((data) => {
      this.salesData = data.map((item) => ({
        name: item.ngay, // Ngày
        value: item.tongtiendaban, // Tổng tiền bán
      }));
    });

    // Load dữ liệu doanh thu theo năm
    this.statisticsService.getYearlySales().subscribe((data) => {
      console.log(data)
      this.salesData1 = data.map((item) => ({
        name: `Tháng ${item.thang}`, // Tháng
        value: item.tongtiendaban, // Tổng tiền bán
      }));
    });

    // Load thống kê tổng quan
    this.statisticsService.getStatistics().subscribe((data) => {
      this.stats = data;
    });
  }

}
