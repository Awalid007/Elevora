import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, Calendar, Megaphone, Inbox, Settings, 
  CreditCard, PieChart, Menu, Search, Bell, Plus, TrendingUp, MonitorPlay
} from 'lucide-react';
import './index.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Conversations', icon: <Inbox size={20} /> },
    { name: 'Calendars', icon: <Calendar size={20} /> },
    { name: 'Contacts', icon: <Users size={20} /> },
    { name: 'Opportunities', icon: <PieChart size={20} /> },
    { name: 'Payments', icon: <CreditCard size={20} /> },
    { name: 'Marketing', icon: <Megaphone size={20} /> },
    { name: 'Sites', icon: <MonitorPlay size={20} /> },
    { name: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div style={styles.appContainer}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logoContainer}>
          <div style={styles.logoMark}>e</div>
          <span style={styles.logoText}>Elevora</span>
        </div>
        
        <div style={styles.searchContainer}>
          <Search size={16} color="var(--text-light)" />
          <input type="text" placeholder="Search accounts..." style={styles.searchInput} />
        </div>

        <nav style={styles.navMenu}>
          {navItems.map((item) => (
            <div 
              key={item.name}
              style={{
                ...styles.navItem,
                ...(activeTab === item.name ? styles.navItemActive : {})
              }}
              onClick={() => setActiveTab(item.name)}
            >
              <div style={styles.navIcon}>{item.icon}</div>
              <span style={activeTab === item.name ? styles.navTextActive : {}}>{item.name}</span>
            </div>
          ))}
        </nav>

        <div style={styles.userProfile}>
          <div style={styles.avatar}>A</div>
          <div style={styles.userInfo}>
            <div style={styles.userName}>Aran Admin</div>
            <div style={styles.userRole}>Agency Owner</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.mainContent}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.headerTitle}>
            <Menu size={24} style={styles.mobileMenu} />
            <h2 style={{ fontSize: '20px' }}>{activeTab}</h2>
          </div>
          <div style={styles.headerActions}>
            <button style={styles.iconButton}><Bell size={20} /></button>
            <button style={{...styles.btnPrimary, backgroundColor: 'var(--success)'}}>
              <Plus size={16} style={{marginRight: '6px'}} />
              Add Client
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div style={styles.dashboardContent} className="fade-in">
          
          <div style={{ marginBottom: '24px' }}>
             <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Welcome back, Aran</h1>
             <p style={{ color: 'var(--text-light)' }}>Here is what's happening in your agency today.</p>
          </div>

          {/* Top Stat Cards */}
          <div style={styles.statsGrid}>
            <StatCard title="Total Opportunities" value="48" trend="+12%" type="up" />
            <StatCard title="Pipeline Value" value="$24,500" trend="+5.4%" type="up" />
            <StatCard title="Conversion Rate" value="12.4%" trend="-1.2%" type="down" />
            <StatCard title="Active Clients" value="156" trend="+24%" type="up" />
          </div>

          {/* Charts Row */}
          <div style={styles.chartsGrid}>
            <div style={{...styles.card, gridColumn: 'span 2'}} className="glass-panel">
              <div style={styles.cardHeader}>
                <h3 style={{ fontSize: '18px' }}>Revenue Overview</h3>
                <select style={styles.selectBox}>
                  <option>Last 30 Days</option>
                  <option>This Year</option>
                </select>
              </div>
              <div style={styles.chartPlaceholder}>
                 <div style={styles.barContainer}>
                    {[40, 60, 30, 80, 50, 90, 70, 45, 100, 65, 85, 75].map((h, i) => (
                      <div key={i} style={{...styles.bar, height: `${h}%`}}></div>
                    ))}
                 </div>
              </div>
            </div>
            
            <div style={styles.card} className="glass-panel">
              <div style={styles.cardHeader}>
                <h3 style={{ fontSize: '18px' }}>Recent Tasks</h3>
                <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '14px' }}>View all</button>
              </div>
              <div style={styles.taskList}>
                <TaskItem text="Follow up with John Doe" time="Today, 2:00 PM" />
                <TaskItem text="Upload new templates" time="Today, 4:30 PM" />
                <TaskItem text="Review onboarding flow" time="Tomorrow" />
                <TaskItem text="Client implementation meeting" time="Tomorrow, 10:00 AM" />
                <TaskItem text="Send monthly reports" time="Friday" />
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

// --- Subcomponents ---

const StatCard = ({ title, value, trend, type }) => {
  const isUp = type === 'up';
  return (
    <div style={styles.statCard} className="glass-panel">
      <div style={styles.statTitle}>{title}</div>
      <div style={styles.statValueRow}>
        <div style={styles.statValue}>{value}</div>
        <div style={{
          ...styles.statTrend,
          color: isUp ? 'var(--success)' : '#EF4444',
          backgroundColor: isUp ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)'
        }}>
          {isUp ? <TrendingUp size={14}/> : <TrendingUp size={14} style={{transform: 'scaleY(-1)'}} />}
          <span style={{marginLeft: '4px'}}>{trend}</span>
        </div>
      </div>
    </div>
  );
};

const TaskItem = ({ text, time }) => (
  <div style={styles.taskItem}>
    <div style={styles.taskCheckbox}>
       <div style={styles.checkboxInner}></div>
    </div>
    <div style={styles.taskDetails}>
      <div style={styles.taskText}>{text}</div>
      <div style={styles.taskTime}>{time}</div>
    </div>
  </div>
);

// --- CSS-in-JS Styles ---

const styles = {
  appContainer: {
    display: 'flex',
    height: '100vh',
    overflow: 'hidden',
    backgroundColor: 'var(--bg-main)',
  },
  sidebar: {
    width: '260px',
    backgroundColor: 'var(--bg-secondary)',
    borderRight: '1px solid var(--border-color)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 16px',
    zIndex: 10,
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '32px',
    padding: '0 8px',
  },
  logoMark: {
    width: '32px',
    height: '32px',
    backgroundColor: 'var(--primary)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: '22px',
    marginRight: '12px',
    fontFamily: 'serif',
    paddingBottom: '2px', // slight optical adjustment
  },
  logoText: {
    color: 'var(--text-main)',
    fontSize: '22px',
    fontWeight: '700',
    letterSpacing: '-0.5px'
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: '8px',
    padding: '10px 12px',
    marginBottom: '24px',
    border: '1px solid var(--border-color)',
  },
  searchInput: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-main)',
    outline: 'none',
    marginLeft: '8px',
    width: '100%',
    fontSize: '14px',
  },
  navMenu: {
    flex: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 14px',
    borderRadius: '8px',
    cursor: 'pointer',
    color: 'var(--text-light)',
    transition: 'all 0.2s ease',
    fontSize: '15px',
    fontWeight: '500',
  },
  navItemActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    color: 'var(--primary)',
  },
  navTextActive: {
    fontWeight: '600',
  },
  navIcon: {
    marginRight: '14px',
    display: 'flex',
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px 12px',
    marginTop: 'auto',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  avatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontWeight: 'bold',
    marginRight: '12px',
    fontSize: '14px',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  userName: {
    color: 'var(--text-main)',
    fontSize: '14px',
    fontWeight: '600',
  },
  userRole: {
    color: 'var(--text-light)',
    fontSize: '12px',
    marginTop: '2px',
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    height: '76px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    backgroundColor: 'var(--bg-main)',
    zIndex: 5,
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
  },
  mobileMenu: {
    display: 'none',
    marginRight: '16px',
    cursor: 'pointer',
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  iconButton: {
    background: 'none',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-light)',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  btnPrimary: {
    display: 'flex',
    alignItems: 'center',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'opacity 0.2s',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  dashboardContent: {
    padding: '32px',
    overflowY: 'auto',
    flex: 1,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
    marginBottom: '32px',
  },
  statCard: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  statTitle: {
    fontSize: '14px',
    color: 'var(--text-light)',
    marginBottom: '16px',
    fontWeight: '500',
  },
  statValueRow: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  statValue: {
    fontSize: '32px',
    fontWeight: '700',
    color: 'var(--text-main)',
    lineHeight: '1',
  },
  statTrend: {
    display: 'flex',
    alignItems: 'center',
    padding: '6px 10px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
  },
  card: {
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  },
  selectBox: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'var(--text-light)',
    padding: '8px 12px',
    borderRadius: '6px',
    outline: 'none',
    cursor: 'pointer',
  },
  chartPlaceholder: {
    flex: 1,
    minHeight: '220px',
    display: 'flex',
    alignItems: 'flex-end',
    borderTop: '1px solid rgba(255,255,255,0.05)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    padding: '20px 0',
  },
  barContainer: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: '100%',
    height: '100%',
    gap: '12px',
  },
  bar: {
    flex: 1,
    backgroundColor: 'var(--primary)',
    borderRadius: '4px 4px 0 0',
    opacity: '0.85',
    transition: 'height 1s ease',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  taskItem: {
    display: 'flex',
    alignItems: 'flex-start',
    padding: '12px',
    borderRadius: '8px',
    transition: 'background 0.2s',
    cursor: 'pointer',
  },
  taskCheckbox: {
    width: '20px',
    height: '20px',
    border: '2px solid rgba(255,255,255,0.2)',
    borderRadius: '6px',
    marginRight: '14px',
    marginTop: '2px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskDetails: {
    display: 'flex',
    flexDirection: 'column',
  },
  taskText: {
    color: 'var(--text-main)',
    fontSize: '14px',
    fontWeight: '500',
  },
  taskTime: {
    color: 'var(--text-light)',
    fontSize: '12px',
    marginTop: '6px',
  }
};

export default App;
