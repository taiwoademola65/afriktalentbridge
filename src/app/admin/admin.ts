import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';

interface QuickAction {
  title: string;
  icon: string;
}

interface Activity {
  id: number;
  title: string;
  user: string;
  date: string;
  status: string;
}

@Component({
  selector: 'app-admin',
  imports: [CommonModule, Navbar, Footer],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  // Dashboard Statistics
  totalNgos = 48;
  activeCampaigns = 32;
  totalUsers = 156;
  totalRevenue = '$125,430';

  // Quick Actions
  quickActions: QuickAction[] = [
    {
      title: 'Add New NGO',
      icon: 'fa-solid fa-plus',
    },
    {
      title: 'Approve Campaigns',
      icon: 'fa-solid fa-check',
    },
    {
      title: 'View Reports',
      icon: 'fa-solid fa-file-chart-line',
    },
    {
      title: 'Send Notification',
      icon: 'fa-solid fa-bell',
    },
  ];

  // Recent Activity
  recentActivity: Activity[] = [
    {
      id: 1,
      title: 'New NGO Registration - Hope Foundation',
      user: 'Admin User',
      date: '2024-08-14',
      status: 'Pending',
    },
    {
      id: 2,
      title: 'Campaign Approval - Education Initiative',
      user: 'John Doe',
      date: '2024-08-13',
      status: 'Completed',
    },
    {
      id: 3,
      title: 'User Role Updated - Sarah Smith',
      user: 'Admin User',
      date: '2024-08-13',
      status: 'Completed',
    },
    {
      id: 4,
      title: 'New Campaign Posted - Clean Water Project',
      user: 'NGO Manager',
      date: '2024-08-12',
      status: 'Completed',
    },
    {
      id: 5,
      title: 'Report Generated - Monthly Analytics',
      user: 'Admin User',
      date: '2024-08-12',
      status: 'Completed',
    },
  ];
}
