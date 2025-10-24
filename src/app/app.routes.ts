import { Routes } from '@angular/router';

// Layouts
import { GuestLayout } from './core/layouts/guest/guest-layout';
import { UserLayout } from './core/layouts/user/user-layout';
import { AdminLayout } from './core/layouts/admin/admin-layout';
import { CustomerLayout } from './core/layouts/customer/customer-layout';
// Features
import { HomeComponents } from './features/guest/home-components/home-components';
import { Dashboardcomponent } from './features/admin/dashboard/dashboardcomponent';
import { Account_admincomponent } from './features/admin/account_admin/account_admin';
import { UserFrofileComponents } from './features/admin/user_frofile/user_frofile';
import { MonAn } from './features/admin/mon-an/mon-an';
// Pages
import { LoginComponent } from './pages/login/login';
import { Register } from './pages/register/register';
import { Account } from './features/guest/account/account';
import { KhachHangDatBan } from './features/admin/khach-hang-dat-ban/khach-hang-dat-ban';
import{LoaiMonAn}from './features/admin/loai-mon-an/loai-mon-an';
import { BanAn } from './features/admin/ban-an/ban-an';
import { DatBan } from './features/guest/dat-ban/dat-ban';
import { HoaDon } from './features/admin/hoa-don/hoa-don';

//customer
import { GoiMonMenu } from './features/customer/goi-mon-menu/goi-mon-menu';

//User
import { XemHoaDon } from './features/user/xem-hoa-don/xem-hoa-don';
import { TaoHoaDon } from './features/user/tao-hoa-don/tao-hoa-don';
import { ThanhToan } from './features/user/thanh-toan/thanh-toan';
import { DashboardUser } from './features/user/dashboard-user/dashboard-user';
import { Blog } from './features/guest/blog/blog';
import { Menu } from './features/guest/menu/menu';
import { LienHe } from './features/guest/lien-he/lien-he';

export const routes: Routes = [
  {
    path: '',
    component: GuestLayout,
    children: [
      { path: '', component: HomeComponents },
      { path: 'home', component: HomeComponents },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: Register },
      { path: 'account', component: Account },
      { path: 'datban', component: DatBan },
      { path: 'blog', component: Blog },
      { path: 'thucdon', component: Menu },
      { path:'lienhe', component:LienHe}
    ]
  },
  {
    path: 'user',
    component: UserLayout,
    children: [
      { path: '', component: DashboardUser },
      { path: 'DashBoardUser', component: DashboardUser },
      { path: 'XemHoaDon', component: XemHoaDon },
      { path: 'TaoHoaDon', component: TaoHoaDon },
      { path: 'ThanhToan', component: ThanhToan }
    ]
  },
  {
    path: 'customer',
    component: CustomerLayout,
    children: [
      { path: '', redirectTo: 'goimon/menu', pathMatch: 'full' },
      { path: 'goimon/menu', component: GoiMonMenu }
    ]
  },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: '', component: Dashboardcomponent },
      { path: 'dashboard', component: Dashboardcomponent },
      { path: 'account_admin', component: Account_admincomponent },
      { path:'user_profile', component:UserFrofileComponents},
      { path:'mon_an', component:MonAn},
      { path:'khach_hang_dat_ban', component:KhachHangDatBan},
      { path:'loai_mon_an', component:LoaiMonAn},
      { path:'Ban_An', component:BanAn},
      { path:'hoa_don', component:HoaDon}
      
    ]
  },
  { path: '**', redirectTo: '' }
];
