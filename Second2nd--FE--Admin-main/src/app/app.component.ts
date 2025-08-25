import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'datta-able';

  /**
   * Component gốc của ứng dụng.
   * - Lắng nghe sự kiện điều hướng để cuộn lên đầu trang mỗi khi route thay đổi.
   * - `titleService` được inject sẵn nếu sau này muốn thay đổi tiêu đề trang.
   */
  constructor(private router: Router,private titleService: Title) {}

  ngOnInit() {
    // Lắng nghe event của Router. Chỉ xử lý khi navigation kết thúc (NavigationEnd).
    // Lưu ý: nếu dùng lazy-loading nhiều, vẫn sẽ reset vị trí scroll mỗi lần chuyển route.
    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return; // Nếu không phải NavigationEnd thì không làm gì
      }

      // Cuộn trang về đầu sau khi chuyển route (UX hay dùng trong SPA)
      window.scrollTo(0, 0);
    });
    
  }
}

