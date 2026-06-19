import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import {
    LucideAngularModule, LayoutDashboard, PenLine, FolderKanban, LogOut,
    Menu, Bell, UserCircle, ListChecks, Target, BarChart2, FileText, X, UploadCloud, ChevronDown, ChevronRight, Briefcase,
    Activity,
    Users,
    Database,
    CreditCard,
    Instagram,
    Twitter,
    Music
} from 'lucide-angular';

@Component({
  selector: 'app-layout',
  imports: [LucideAngularModule, CommonModule, RouterModule,],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
readonly Menu = Menu;
    readonly Bell = Bell;
    readonly UserCircle = UserCircle;
    readonly LogOut = LogOut;
    readonly X = X;

    readonly ChevronDown = ChevronDown;
    readonly ChevronRight = ChevronRight;
    readonly Briefcase = Briefcase;
    readonly Instagram = Instagram;
    readonly Twitter = Twitter;
    readonly Music = Music;
    userDetails : any = {};

    // _storageService = inject(StorageService)

    sidebarOpen = true;
    mobileMenuOpen = false;

    navItems = [
  { path: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/app/user-management', icon: Users, label: 'User Management' },
  { path: '/app/cohort', icon: Briefcase, label: 'Cohort' },
  // { path: '/app/strategies', icon: Activity, label: 'My Strategies' },
  { path: '/app/course-management/courses', icon: Database, label: 'Course Management' },
  // { path: '/app/plan-watchlist', icon: Target, label: 'Watchlist & Plan' },
//   { path: '/reports', icon: FileText, label: 'Reports' },
  // { path: '/app/analysis', icon: BarChart2, label: 'Analysis' },
  // { path: '/app/subscription', icon: CreditCard, label: 'Subscription' }
];

    constructor(private router: Router) {
        // this.userDetails = this._storageService.getItem("user");
     }

    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
    }

    toggleMobileMenu() {
        this.mobileMenuOpen = !this.mobileMenuOpen;
    }

    toggleGroup(group: any) {
        if (this.sidebarOpen) {
            group.expanded = !group.expanded;
        } else {
            this.sidebarOpen = true;
            group.expanded = true;
        }
    }

    logout() {
        // this._storageService.removeItem("token");
        // this._storageService.removeItem("user");
        // this.router.navigate(['/login']);
    }
}
