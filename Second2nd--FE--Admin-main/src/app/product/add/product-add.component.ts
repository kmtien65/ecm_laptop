import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Product } from '../product.model';
import { ProductService } from '../product.service';
import { CategoryService } from 'src/app/category/category.service';
import { DistinctiveService } from 'src/app/distinctive/distinctive.service';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
})
export class ProductAddComponent implements OnInit {
  public Editor = ClassicEditor;  // Instance CKEditor

  // Cấu hình CKEditor
  public editorConfig = {
    toolbar: [
      'bold', 'italic', 'underline', 'strikethrough', 'link', 
      'bulletedList', 'numberedList', 'blockQuote', 'imageUpload', 
      'insertTable', 'mediaEmbed', 'code', 'fontSize', 'fontColor', 
      'fontBackgroundColor', 'alignment', 'indent', 'outdent'
    ],
    language: 'en',
    image: {
      toolbar: ['imageTextAlternative', 'imageStyle:full', 'imageStyle:side', 'linkImage']
    },
    table: {
      contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells']
    },
    removePlugins: ['ImageResize', 'EasyImage']
  };

  newProduct: Product = {
    id: '',
    name: '',
    quantity: 0,
    price: 0,
    description: '',
    status: '',
    isHot: false,
    image1: '',
    image2: '',
    category: '',
    distinctiveIds: ''
  };

  categories: { id: string, name: string }[] = [];
  distinctives: { id: string, name: string }[] = [];
  isSubmitted: boolean = false;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private distinctiveService: DistinctiveService,
    private router: Router
  ) { }

  ngOnInit(): void {
        // Lấy categories từ API
    this.categoryService.getAllCategories().subscribe(
      (data) => {
        this.categories = data;
      },
      (error) => {
        console.error('Error fetching categories:', error);
      }
    );

    // Lấy distinctives từ API
    this.distinctiveService.getAllDistinctives().subscribe({
      next: (data) => {
        this.distinctives = data;
      },
      error: () => {
        alert('Lỗi khi tải đặc trưng.');
      }
    });
  }

  // Kiểm tra kiểu dữ liệu để xác định input có phải là File
  private isFile(input: any): input is File {
    return input instanceof File;
  }

  // Thêm sản phẩm sử dụng FormData và xử lý các thao tác bất đồng bộ
  async addProduct() {
    console.log('Add Product Called');
  
    if (!this.validateProduct()) {
      return;  // Thoát nếu validation thất bại
    }

    try {
      const formData = new FormData();
      formData.append('id', this.newProduct.id);
      formData.append('name', this.newProduct.name);
      formData.append('quantity', this.newProduct.quantity.toString());
      formData.append('price', this.newProduct.price.toString());
      formData.append('description', this.newProduct.description);
      formData.append('status', this.newProduct.status);
      formData.append('isHot', this.newProduct.isHot ? 'true' : 'false');
      formData.append('categoryId', this.newProduct.category);

      // Thêm ảnh nếu chúng là file
      if (this.isFile(this.newProduct.image1)) {
        formData.append('image1', this.newProduct.image1);
      }

      if (this.isFile(this.newProduct.image2)) {
        formData.append('image2', this.newProduct.image2);
      }

      // Thêm distinctive ID (đơn lẻ)
      if (this.newProduct.distinctiveIds) {
        formData.append('distinctiveIds', this.newProduct.distinctiveIds);
      }

      // Gửi FormData để tạo sản phẩm
      this.productService.createProductRaw(formData).subscribe({
        next: (response) => {
          console.log('Product created successfully:', response);
          alert('Thêm sản phẩm thành công!');
          this.router.navigate(['/products']);
        },
        error: (error: HttpErrorResponse) => {
          console.log('Error creating product:', error);
          
          if (error.status) {
            console.log('HTTP Status:', error.status);
            switch (error.status) {
              case 400:
                alert('Dữ liệu không hợp lệ. Vui lòng kiểm tra lại thông tin.');
                break;
              case 401:
                alert('Không có quyền truy cập. Vui lòng đăng nhập lại.');
                break;
              case 403:
                alert('Không có quyền thực hiện thao tác này.');
                break;
              case 404:
                alert('Không tìm thấy resource.');
                break;
              case 409:
                alert('Sản phẩm đã tồn tại hoặc có xung đột dữ liệu.');
                break;
              case 500:
                alert('Lỗi server. Vui lòng thử lại sau.');
                break;
              default:
                alert(`Đã xảy ra lỗi khi thêm sản phẩm. Mã lỗi: ${error.status}`);
            }
          } else {
            alert('Đã xảy ra lỗi kết nối. Vui lòng kiểm tra mạng và thử lại.');
          }
        }
      });
    } catch (error: any) {
      console.log('Unexpected error:', error);
      alert('Đã xảy ra lỗi không mong muốn.');
    }
  }

  // Phương thức validation cho các trường sản phẩm
  validateProduct(): boolean {
    if (!this.newProduct.id || this.newProduct.id.trim().length === 0) {
      alert('ID không được để trống.');
      return false;
    }
    if (!this.newProduct.name || this.newProduct.name.trim().length < 3) {
      alert('Tên sản phẩm không được để trống và phải trên 3 kí tự.');
      return false;
    }
    if (this.newProduct.quantity <= 0) {
      alert('Số lượng phải lớn hơn 0.');
      return false;
    }
    if (this.newProduct.price <= 0) {
      alert('Giá phải lớn hơn 0.');
      return false;
    }
    if (!this.newProduct.category) {
      alert('Danh mục không được để trống.');
      return false;
    }
    return true;
  }

  // Xử lý thay đổi file cho ảnh
  onFileChange(event: any, imageField: 'image1' | 'image2'): void {
    const file = event.target.files[0];
    if (file) {
      this.newProduct[imageField] = file; // Lưu file vào image1 hoặc image2
    }
  }

  // Xử lý thay đổi distinctive (lựa chọn đơn)
  onDistinctiveChange(event: any): void {
    this.newProduct.distinctiveIds = event.target.value; // Cập nhật với ID distinctive đã chọn
  }
}
