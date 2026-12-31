
import { useState } from 'react'
import {
  Wifi, LayoutDashboard, Users, CreditCard, Receipt,
  Settings, Bell, LogOut, Plus, Search, CheckCircle,
  XCircle, Building2, Palette, CalendarDays, ShieldCheck,
  ArrowRight, Menu, TrendingUp, UserCog, Globe, Lock,
  Eye, EyeOff, Mail, Smartphone, ChevronRight
} from 'lucide-react'
import './App.css'

const providerMenus = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Customers', icon: Users },
  { name: 'Internet Plans', icon: Wifi },
  { name: 'Recharge', icon: CreditCard },
  { name: 'Payments', icon: Receipt },
  { name: 'Notifications', icon: Bell },
  { name: 'Staff Management', icon: UserCog },
  { name: 'Subscription', icon: CalendarDays },
  { name: 'Company Settings', icon: Settings },
]

const sampleCustomers = [
  { name: 'Rahul Sharma', mobile: '9876543210', plan: 'Premium 100 Mbps', amount: '₹799', status: 'Active' },
  { name: 'Priya Patel', mobile: '9876543211', plan: 'Basic 50 Mbps', amount: '₹499', status: 'Active' },
  { name: 'Amit Verma', mobile: '9876543212', plan: 'Standard 75 Mbps', amount: '₹649', status: 'Expired' },
]

function App() {
  const [screen, setScreen] = useState('landing')
  const [activeMenu, setActiveMenu] = useState('Dashboard')
  const [role, setRole] = useState('provider')
  const [showPassword, setShowPassword] = useState(false)
  const [registered, setRegistered] = useState(false)
  const [providerName, setProviderName] = useState('ABC Broadband')
  const [brandColor, setBrandColor] = useState('#6658e8')
  const [brandLogo, setBrandLogo] = useState('')
  const [companyEmail, setCompanyEmail] = useState('admin@abcbroadband.in')
  const [companyPhone, setCompanyPhone] = useState('9876543210')
  const [planPeriod, setPlanPeriod] = useState('monthly')
  const [search, setSearch] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const goTo = (page) => {
    setScreen(page)
    setMobileMenu(false)
  }

  const login = (selectedRole) => {
    setRole(selectedRole)
    setActiveMenu(selectedRole === 'superadmin' ? 'Providers' : 'Dashboard')
    setScreen('portal')
  }

  const logout = () => {
    setScreen('landing')
    setActiveMenu('Dashboard')
  }

  const submitRegistration = (event) => {
    event.preventDefault()
    setRegistered(true)
  }

  const pageContent = () => {
    if (role === 'superadmin') {
      return <SuperAdmin />
    }

    switch (activeMenu) {
      case 'Dashboard': return <ProviderDashboard providerName={providerName} />
      case 'Customers': return <Customers search={search} setSearch={setSearch} />
      case 'Internet Plans': return <Plans />
      case 'Recharge': return <Recharge />
      case 'Payments': return <Payments />
      case 'Notifications': return <Notifications />
      case 'Staff Management': return <Staff />
      case 'Subscription': return <Subscription planPeriod={planPeriod} setPlanPeriod={setPlanPeriod} />
      case 'Company Settings':
        return <CompanySettings
          providerName={providerName}
          setProviderName={setProviderName}
          brandColor={brandColor}
          setBrandColor={setBrandColor}
          brandLogo={brandLogo}
          setBrandLogo={setBrandLogo}
          companyEmail={companyEmail}
          setCompanyEmail={setCompanyEmail}
          companyPhone={companyPhone}
          setCompanyPhone={setCompanyPhone}
        />
      default: return <ProviderDashboard providerName={providerName} />
    }
  }

  if (screen === 'landing') {
    return <Landing goTo={goTo} />
  }

  if (screen === 'login') {
    return (
      <AuthLayout goTo={goTo}>
        <div className="auth-heading">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Login to FiberFlow</h1>
          <p>Manage your internet business from one place.</p>
        </div>
        <form className="auth-form" onSubmit={e => { e.preventDefault(); login(role) }}>
          <label>Login as</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="provider">Internet Provider</option>
            <option value="superadmin">FiberFlow Super Admin (demo)</option>
          </select>
          <label>Email address</label>
          <div className="auth-input"><Mail size={17}/><input type="email" placeholder="Enter your email" required/></div>
          <label>Password</label>
          <div className="auth-input">
            <Lock size={17}/>
            <input type={showPassword ? 'text' : 'password'} placeholder="Enter your password" required/>
            <button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button>
          </div>
          <div className="auth-options">
            <label className="remember"><input type="checkbox"/> Remember me</label>
            <button type="button" className="text-button" onClick={() => goTo('forgot')}>Forgot password?</button>
          </div>
          <button className="primary-button full-button">Login to Account <ArrowRight size={17}/></button>
        </form>
        <p className="auth-bottom">Don't have an account? <button className="text-button" onClick={() => goTo('register')}>Register your ISP</button></p>
        <p className="demo-note">Demo frontend only. Real account authentication will be connected later.</p>
      </AuthLayout>
    )
  }

  if (screen === 'register') {
    return (
      <AuthLayout goTo={goTo}>
        {!registered ? (
          <>
            <div className="auth-heading">
              <span className="eyebrow">JOIN FIBERFLOW</span>
              <h1>Register your ISP</h1>
              <p>Create your business account. Our team will review your application.</p>
            </div>
            <form className="auth-form" onSubmit={submitRegistration}>
              <label>Business / ISP name</label>
              <input required placeholder="e.g. ABC Broadband"/>
              <label>Owner full name</label>
              <input required placeholder="Enter your full name"/>
              <label>Business email</label>
              <input required type="email" placeholder="company@example.com"/>
              <label>Mobile number</label>
              <input required type="tel" pattern="[0-9]{10}" placeholder="10-digit mobile number"/>
              <label>Business location</label>
              <input required placeholder="City, State"/>
              <label>Create password</label>
              <input required type="password" minLength="8" placeholder="Minimum 8 characters"/>
              <label>Choose platform subscription</label>
              <select value={planPeriod} onChange={e => setPlanPeriod(e.target.value)}>
                <option value="monthly">Monthly subscription</option>
                <option value="yearly">Yearly subscription</option>
              </select>
              <button className="primary-button full-button">Submit Registration <ArrowRight size={17}/></button>
            </form>
            <p className="auth-bottom">Already registered? <button className="text-button" onClick={() => goTo('login')}>Login</button></p>
          </>
        ) : (
          <div className="success-state">
            <CheckCircle size={54}/>
            <h1>Application submitted!</h1>
            <p>Your ISP registration has been submitted for Super Admin approval.</p>
            <div className="approval-box"><strong>Application status</strong><span className="status pending-status">Pending approval</span></div>
            <button className="primary-button full-button" onClick={() => {setRegistered(false); goTo('login')}}>Back to Login</button>
          </div>
        )}
      </AuthLayout>
    )
  }

  if (screen === 'forgot') {
    return (
      <AuthLayout goTo={goTo}>
        <div className="auth-heading">
          <span className="eyebrow">ACCOUNT RECOVERY</span>
          <h1>Forgot password?</h1>
          <p>Enter your registered email address to request a password reset.</p>
        </div>
        <form className="auth-form" onSubmit={e => {e.preventDefault(); alert('Demo only: password reset will be connected to the backend.')}}>
          <label>Registered email address</label>
          <div className="auth-input"><Mail size={17}/><input required type="email" placeholder="Enter your email"/></div>
          <button className="primary-button full-button">Send reset instructions</button>
        </form>
        <p className="auth-bottom"><button className="text-button" onClick={() => goTo('login')}>Back to login</button></p>
      </AuthLayout>
    )
  }

  return (
<div className="app-container" style={{ '--brand-color': brandColor }}>      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
  {brandLogo
    ? <img src={brandLogo} alt="Company logo" />
    : <Wifi size={25} />
  }
</div>
          <div><h2>FiberFlow</h2><span>{role === 'superadmin' ? 'PLATFORM ADMIN' : 'ISP MANAGEMENT'}</span></div>
        </div>

        <div className="menu-label">{role === 'superadmin' ? 'PLATFORM MENU' : 'BUSINESS MENU'}</div>
        <nav>
          {(role === 'superadmin'
            ? [{name:'Providers',icon:Building2},{name:'Platform Analytics',icon:LayoutDashboard},{name:'Subscriptions',icon:CreditCard},{name:'Settings',icon:Settings}]
            : providerMenus
          ).map(item => {
            const Icon = item.icon
            return (
              <button key={item.name} className={`menu-item ${activeMenu === item.name ? 'active' : ''}`}
                onClick={() => {setActiveMenu(item.name);setSearch('');setMobileMenu(false)}}>
                <Icon size={19}/><span>{item.name}</span>
              </button>
            )
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">{role === 'superadmin' ? 'S' : 'A'}</div>
            <div><strong>{role === 'superadmin' ? 'Super Admin' : 'ISP Owner'}</strong><small>{role === 'superadmin' ? 'Platform administrator' : providerName}</small></div>
            <button title="Logout" onClick={logout}><LogOut size={18}/></button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)}><Menu/></button>
          <div><span className="breadcrumb">FiberFlow / {activeMenu}</span><h2>{activeMenu}</h2></div>
          <div className="top-actions">
            <div className="top-avatar">{role === 'superadmin' ? 'S' : 'A'}</div>
          </div>
        </header>
        <section className="dashboard">{pageContent()}</section>
      </main>
    </div>
  )
}

function Landing({ goTo }) {
  return (
    <div className="public-page">
      <header className="public-nav">
        <div className="public-logo"><span><Wifi/></span> FiberFlow</div>
        <nav><a href="#features">Features</a><a href="#how">How it works</a><a href="#pricing">Pricing</a></nav>
        <div className="public-actions">
          <button className="nav-login" onClick={() => goTo('login')}>Login</button>
          <button className="primary-button" onClick={() => goTo('register')}>Register your ISP <ArrowRight size={16}/></button>
        </div>
      </header>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">ONE PLATFORM. EVERY ISP BUSINESS.</span>
          <h1>Run your internet business <span>smarter.</span></h1>
          <p>Manage customers, broadband plans, recharges, payments and expiry reminders from one simple platform built for internet service providers.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => goTo('register')}>Register your ISP <ArrowRight size={17}/></button>
            <button className="secondary-button" onClick={() => goTo('login')}>Explore demo</button>
          </div>
          <div className="hero-trust"><ShieldCheck size={17}/> Separate and secure business workspaces for every provider.</div>
        </div>
        <div className="hero-preview">
          <div className="preview-top"><div className="preview-logo"><Wifi size={17}/> FiberFlow</div><span>Provider workspace</span></div>
          <div className="preview-welcome">Good morning, ABC Broadband 👋</div>
          <div className="preview-cards">
            <div><span>Total customers</span><strong>850</strong></div>
            <div><span>Active plans</span><strong>720</strong></div>
          </div>
          <div className="preview-revenue"><span>Monthly revenue</span><strong>₹1,25,000</strong><div className="preview-bars">{[35,55,42,70,58,85,66,92].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div></div>
          <div className="preview-bottom"><span><i/> Network active</span><span>Business overview</span></div>
        </div>
      </section>
      <section className="feature-section" id="features">
        <div className="section-heading"><span className="eyebrow">BUILT FOR ISP OWNERS</span><h2>Everything your ISP business needs</h2><p>One workspace to manage your daily operations.</p></div>
        <div className="feature-grid">
          {[
            [Users,'Customer management','Maintain customer records and subscription details.'],
            [Wifi,'Internet plans','Create and manage your own broadband packages.'],
            [CreditCard,'Recharge and payments','Track renewals, collections and pending payments.'],
            [Bell,'Automatic reminders','Notify customers about upcoming plan expiry.'],
            [Palette,'Custom branding','Use your company name, logo and brand colour.'],
            [UserCog,'Staff management','Give your employees access to your business workspace.']
          ].map(([Icon,title,desc])=><div className="feature-card" key={title}><div><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p></div>)}
        </div>
      </section>
      <section className="how-section" id="how"><div className="section-heading"><span className="eyebrow">GET STARTED</span><h2>Start managing your ISP in three steps</h2></div><div className="steps-grid"><div><b>01</b><h3>Register your business</h3><p>Submit your ISP details for platform approval.</p></div><div><b>02</b><h3>Set up your workspace</h3><p>Add your logo, brand colour, plans and staff.</p></div><div><b>03</b><h3>Manage your customers</h3><p>Track recharges, payments and expiry reminders.</p></div></div></section>
      <section className="pricing-section" id="pricing">
        <div className="section-heading"><span className="eyebrow">SIMPLE SUBSCRIPTIONS</span><h2>Choose how you want to subscribe</h2><p>Both billing options will be available to approved providers.</p></div>
        <div className="pricing-grid"><div className="price-card"><span>MONTHLY</span><h3>Monthly plan</h3><p>Flexible month-to-month subscription.</p><strong>Price to be announced</strong><button className="secondary-button" onClick={() => {goTo('register')}}>Register monthly</button></div><div className="price-card featured-price"><span>YEARLY</span><h3>Annual plan</h3><p>One annual subscription for your business.</p><strong>Price to be announced</strong><button className="primary-button" onClick={() => {goTo('register')}}>Register yearly</button></div></div>
      </section>
      <footer className="public-footer"><div className="public-logo"><span><Wifi/></span> FiberFlow</div><p>ISP business management, made simpler.</p><button className="nav-login" onClick={() => goTo('login')}>Provider Login</button><small>© 2026 FiberFlow. All rights reserved.</small></footer>
    </div>
  )
}

function AuthLayout({children,goTo}) {
  return <div className="auth-page"><div className="auth-side"><button className="auth-logo" onClick={() => goTo('landing')}><Wifi/> FiberFlow</button><div><span className="eyebrow">YOUR ISP. YOUR BUSINESS.</span><h2>One platform to keep your connections running.</h2><p>Manage customers, plans and payments with your own dedicated business workspace.</p></div><small>© 2026 FiberFlow</small></div><div className="auth-main"><button className="back-home" onClick={() => goTo('landing')}>← Back to website</button><div className="auth-card">{children}</div></div></div>
}

function ProviderDashboard({providerName}) {
  return <><div className="welcome"><div><h1>Welcome back, {providerName}! 👋</h1><p>Here is your business overview.</p></div><span className="date-button">Provider workspace</span></div><div className="stats-grid">{[['Total Customers','850'],['Active Connections','720'],['Monthly Revenue','₹1,25,000'],['Pending Payments','₹12,500']].map(([name,value])=><div className="stat-card" key={name}><div className="stat-top">{name}<span className="stat-icon purple"><TrendingUp/></span></div><h2>{value}</h2><p className="positive">Business overview</p></div>)}</div><div className="panel"><div className="panel-heading"><div><h3>Recent Customers</h3><p>Your latest customer records.</p></div></div><CustomerTable customers={sampleCustomers}/></div></>
}

function CustomerTable({customers}) {
  return <div className="table-wrap"><table><thead><tr><th>Customer</th><th>Mobile</th><th>Plan</th><th>Monthly fee</th><th>Status</th></tr></thead><tbody>{customers.map(c=><tr key={c.mobile}><td><strong>{c.name}</strong></td><td>{c.mobile}</td><td>{c.plan}</td><td>{c.amount}</td><td><span className={`status ${c.status==='Active'?'active-status':'pending-status'}`}>{c.status}</span></td></tr>)}</tbody></table></div>
}

function Customers({search,setSearch}) {
  const filtered=sampleCustomers.filter(c=>c.name.toLowerCase().includes(search.toLowerCase())||c.mobile.includes(search))
  return <div className="panel"><div className="panel-heading"><div><h3>Customer Management</h3><p>Manage your own internet subscribers.</p></div><button className="primary-button"><Plus size={16}/> Add Customer</button></div><div className="search-box page-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name or mobile"/></div><CustomerTable customers={filtered}/></div>
}

function Plans() {
  return <div className="panel"><div className="panel-heading"><div><h3>Your Internet Plans</h3><p>Create packages for your customers.</p></div><button className="primary-button"><Plus size={16}/> Create Plan</button></div><div className="plans-grid">{[['Basic','50 Mbps','₹499'],['Standard','75 Mbps','₹649'],['Premium','100 Mbps','₹799'],['Ultra','200 Mbps','₹1,199']].map(p=><div className="plan-card" key={p[0]}><Wifi/><h3>{p[0]}</h3><h2>{p[2]}<small>/month</small></h2><p>{p[1]} speed</p><p>30 days validity</p><button className="secondary-button">Edit plan</button></div>)}</div></div>
}

function Recharge() {
  return <div className="panel"><h3>Customer Recharge</h3><p>Renew a customer's internet connection.</p><form className="recharge-form" onSubmit={e=>{e.preventDefault();alert('Demo only: recharge processing will be connected to the backend.')}}><label>Customer mobile number</label><input required pattern="[0-9]{10}" placeholder="Enter 10-digit mobile number"/><label>Select internet plan</label><select><option>Choose plan</option><option>Basic - ₹499</option><option>Standard - ₹649</option><option>Premium - ₹799</option><option>Ultra - ₹1,199</option></select><label>Payment method</label><select><option>Cash</option><option>UPI</option><option>Bank transfer</option></select><button className="primary-button">Continue recharge</button></form></div>
}

function Payments() {
  return <div className="panel"><div className="panel-heading"><div><h3>Payments</h3><p>Track payments received from your customers.</p></div><button className="secondary-button"><Receipt size={16}/> Export records</button></div><div className="stats-grid mini-stats"><div className="stat-card"><span>Collected</span><h2>₹1,25,000</h2></div><div className="stat-card"><span>Outstanding</span><h2>₹12,500</h2></div></div><CustomerTable customers={sampleCustomers}/></div>
}

function Notifications() {
  return <div className="panel"><div className="panel-heading"><div><h3>Notifications and Reminders</h3><p>Review subscription expiry and payment reminders.</p></div><span className="status pending-status">Demo preview</span></div><div className="notification-list">{[['Amit Verma','Internet plan expired','Expired'],['Rahul Sharma','Plan expires in 3 days','Upcoming'],['Priya Patel','Payment received','Paid']].map(n=><div className="notification-row" key={n[0]}><div className="notification-symbol"><Bell/></div><div><strong>{n[0]}</strong><p>{n[1]}</p></div><span className={`status ${n[2]==='Paid'?'active-status':'pending-status'}`}>{n[2]}</span></div>)}</div><p className="demo-note">Actual SMS and WhatsApp delivery will be added when we connect MSG91 and WhatsApp Business API.</p></div>
}

function Staff() {
  return <div className="panel"><div className="panel-heading"><div><h3>Staff Management</h3><p>Manage employees in your business workspace.</p></div><button className="primary-button"><Plus size={16}/> Invite staff</button></div><CustomerTable customers={[{name:'Admin User',mobile:'9876543210',plan:'Owner',amount:'Full access',status:'Active'},{name:'Support Staff',mobile:'9876543212',plan:'Staff',amount:'Limited access',status:'Active'}]}/></div>
}

function Subscription({planPeriod,setPlanPeriod}) {
  return <div className="panel"><h3>FiberFlow Subscription</h3><p>Choose a billing period for your provider account.</p><div className="billing-toggle"><button className={planPeriod==='monthly'?'selected':''} onClick={()=>setPlanPeriod('monthly')}>Monthly billing</button><button className={planPeriod==='yearly'?'selected':''} onClick={()=>setPlanPeriod('yearly')}>Yearly billing</button></div><div className="subscription-card"><span className="eyebrow">PROVIDER SUBSCRIPTION</span><h2>{planPeriod==='monthly'?'Monthly':'Yearly'} plan</h2><p>{planPeriod==='monthly'?'Billed every month.':'Billed once per year.'}</p><h3>Pricing to be announced</h3><span className="status pending-status">Demo subscription</span></div></div>
}

function CompanySettings({providerName,setProviderName,brandColor,setBrandColor,brandLogo,setBrandLogo,companyEmail,setCompanyEmail,companyPhone,setCompanyPhone}) {
  return <div className="panel"><div className="panel-heading"><div><h3>Company Branding and Settings</h3><p>Personalize your own provider workspace.</p></div><Palette/></div><div className="recharge-form"><label>Company / ISP name</label><input value={providerName} onChange={e=>setProviderName(e.target.value)}/><label>Company email</label><input value={companyEmail} onChange={e=>setCompanyEmail(e.target.value)}/><label>Contact number</label><input value={companyPhone} onChange={e=>setCompanyPhone(e.target.value)}/><label>Brand colour</label><div className="color-picker"><input type="color" value={brandColor} onChange={e=>setBrandColor(e.target.value)}/><span>{brandColor}</span></div><label>Company logo URL (optional demo)</label><input value={brandLogo} onChange={e=>setBrandLogo(e.target.value)} placeholder="Paste image URL"/><button className="primary-button" onClick={()=>alert('Demo only: settings are currently stored in page state.')}>Save company settings</button></div></div>
}

function SuperAdmin() {
  const [providers,setProviders]=useState([{name:'ABC Broadband',owner:'Rahul Shah',email:'abc@example.com',location:'Mumbai',status:'Pending'},{name:'FastNet Internet',owner:'Priya Mehta',email:'fastnet@example.com',location:'Pune',status:'Pending'},{name:'CityLink Broadband',owner:'Amit Joshi',email:'city@example.com',location:'Thane',status:'Approved'}])
  const update=(index,status)=>setProviders(old=>old.map((p,i)=>i===index?{...p,status}:p))
  return <><div className="welcome"><div><h1>Platform administration</h1><p>Manage ISP applications across FiberFlow.</p></div><span className="status active-status">Super Admin</span></div><div className="stats-grid"><div className="stat-card"><span>Total providers</span><h2>{providers.length}</h2></div><div className="stat-card"><span>Pending applications</span><h2>{providers.filter(p=>p.status==='Pending').length}</h2></div><div className="stat-card"><span>Approved providers</span><h2>{providers.filter(p=>p.status==='Approved').length}</h2></div><div className="stat-card"><span>Suspended providers</span><h2>{providers.filter(p=>p.status==='Rejected').length}</h2></div></div><div className="panel"><div className="panel-heading"><div><h3>Provider applications</h3><p>Review and approve ISP registrations.</p></div></div><div className="provider-list">{providers.map((p,i)=><div className="provider-row" key={p.email}><div className="provider-symbol"><Building2/></div><div className="provider-details"><strong>{p.name}</strong><span>{p.owner} · {p.email} · {p.location}</span></div><span className={`status ${p.status==='Approved'?'active-status':p.status==='Rejected'?'expired-status':'pending-status'}`}>{p.status}</span><div className="provider-actions">{p.status==='Pending'?<><button title="Approve" onClick={()=>update(i,'Approved')}><CheckCircle/></button><button title="Reject" onClick={()=>update(i,'Rejected')}><XCircle/></button></>:<button title="Reset to pending" onClick={()=>update(i,'Pending')}>Reset</button>}</div></div>)}</div></div><div className="panel admin-info"><h3>Platform subscription model</h3><p>Provider subscription options: monthly and yearly. Configure actual pricing, payment collection and renewal rules in a later development stage.</p></div></>
}

export default App
