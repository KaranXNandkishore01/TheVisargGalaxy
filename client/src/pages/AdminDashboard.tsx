import {
  Briefcase,
  FileText,
  FolderKanban,
  ImagePlus,
  LogOut,
  Plus,
  ShoppingBag,
  Trash2,
  Users,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import {
  blogsApi,
  clearAdminToken,
  fileToDataUrl,
  getAdminToken,
  ordersApi,
  projectOrdersApi,
  projectsApi,
  servicesApi,
  teamApi,
  verifySession,
  type BlogPostRecord,
  type OrderRecord,
  type ProjectOrderRecord,
  type ProjectRecord,
  type ServiceOfferRecord,
  type TeamMemberRecord,
} from '@/services/managementApi';

type TabId = 'orders' | 'services' | 'projects' | 'blogs' | 'team';

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>('orders');
  const [adminUser, setAdminUser] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [projectOrders, setProjectOrders] = useState<ProjectOrderRecord[]>([]);
  const [services, setServices] = useState<ServiceOfferRecord[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [blogs, setBlogs] = useState<BlogPostRecord[]>([]);
  const [team, setTeam] = useState<TeamMemberRecord[]>([]);

  // Service / Offer Form State
  const [serviceForm, setServiceForm] = useState<ServiceOfferRecord>({
    number: '05',
    slug: '',
    title: '',
    description: '',
    offerBadge: '',
    pricingNote: '',
    capabilities: [],
    visualType: 'engineering',
    isActive: true,
  });
  const [capabilitiesInput, setCapabilitiesInput] = useState('');

  // Project Form State
  const [projectForm, setProjectForm] = useState<ProjectRecord>({
    slug: '',
    title: '',
    category: 'Web Applications',
    shortDescription: '',
    overview: '',
    challenge: '',
    approach: '',
    imageUrl: '',
    architecture: [],
    deliverables: [],
    aspect: 'wide',
    isPublished: true,
  });
  const [deliverablesInput, setDeliverablesInput] = useState('');

  // Blog Form State
  const [blogForm, setBlogForm] = useState<BlogPostRecord>({
    slug: '',
    title: '',
    category: 'Technology',
    readingTime: '5 min read',
    coverImage: '',
    excerpt: '',
    content: [],
    authorNote: 'The Visarg Galaxy Studio',
    isPublished: true,
  });
  const [blogBodyInput, setBlogBodyInput] = useState('');

  // Team Member Form State
  const [teamForm, setTeamForm] = useState<TeamMemberRecord>({
    name: '',
    designation: 'Founder & CEO',
    thought: '',
    photoUrl: '',
    order: 1,
    isPublished: true,
  });

  usePageMeta('Management Dashboard — The Visarg Galaxy', 'Studio management dashboard.');

  const loadAll = useCallback(async () => {
    setError(null);
    try {
      const [ordersData, projectOrdersData, servicesData, projectsData, blogsData, teamData] =
        await Promise.all([
          ordersApi.list(),
          projectOrdersApi.list(),
          servicesApi.list(),
          projectsApi.list(),
          blogsApi.list(),
          teamApi.list(),
        ]);
      setOrders(ordersData);
      setProjectOrders(projectOrdersData);
      setServices(servicesData);
      setProjects(projectsData);
      setBlogs(blogsData);
      setTeam(teamData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard data.');
    }
  }, []);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }

    verifySession()
      .then((session) => {
        setAdminUser(session.userId);
        return loadAll();
      })
      .catch(() => {
        clearAdminToken();
        navigate('/login', { replace: true });
      })
      .finally(() => setLoading(false));
  }, [navigate, loadAll]);

  const notify = (msg: string) => {
    setFeedback(msg);
    setError(null);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleLogout = () => {
    clearAdminToken();
    navigate('/login', { replace: true });
  };

  const handleOrderStatusChange = async (
    order: OrderRecord,
    status: OrderRecord['status'],
    adminNotes: string
  ) => {
    try {
      const updated = await ordersApi.update(order._id, status, adminNotes);
      setOrders((prev) => prev.map((item) => (item._id === order._id ? updated : item)));
      notify('Order updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update order.');
    }
  };

  const handleDeleteOrder = async (id: string) => {
    try {
      await ordersApi.remove(id);
      setOrders((prev) => prev.filter((item) => item._id !== id));
      notify('Order deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete order.');
    }
  };

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: ServiceOfferRecord = {
        ...serviceForm,
        slug: serviceForm.slug || toSlug(serviceForm.title),
        capabilities: capabilitiesInput
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const created = await servicesApi.create(payload);
      setServices((prev) => [...prev, created]);
      setServiceForm({
        number: `0${services.length + 2}`,
        slug: '',
        title: '',
        description: '',
        offerBadge: '',
        pricingNote: '',
        capabilities: [],
        visualType: 'engineering',
        isActive: true,
      });
      setCapabilitiesInput('');
      notify('Service / offer added.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create service.');
    }
  };

  const handleProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      setProjectForm((prev) => ({ ...prev, imageUrl: dataUrl }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: ProjectRecord = {
        ...projectForm,
        slug: projectForm.slug || toSlug(projectForm.title),
        deliverables: deliverablesInput
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const created = await projectsApi.create(payload);
      setProjects((prev) => [created, ...prev]);
      setProjectForm({
        slug: '',
        title: '',
        category: 'Web Applications',
        shortDescription: '',
        overview: '',
        challenge: '',
        approach: '',
        imageUrl: '',
        architecture: [],
        deliverables: [],
        aspect: 'wide',
        isPublished: true,
      });
      setDeliverablesInput('');
      notify('Project published.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project.');
    }
  };

  const handleBlogImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      setBlogForm((prev) => ({ ...prev, coverImage: dataUrl }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Cover image upload failed.');
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const paragraphs = blogBodyInput
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean);
      const payload: BlogPostRecord = {
        ...blogForm,
        slug: blogForm.slug || toSlug(blogForm.title),
        content: paragraphs,
      };
      const created = await blogsApi.create(payload);
      setBlogs((prev) => [created, ...prev]);
      setBlogForm({
        slug: '',
        title: '',
        category: 'Technology',
        readingTime: '5 min read',
        coverImage: '',
        excerpt: '',
        content: [],
        authorNote: 'The Visarg Galaxy Studio',
        isPublished: true,
      });
      setBlogBodyInput('');
      notify('Blog article published.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish blog.');
    }
  };

  const handleTeamPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      setTeamForm((prev) => ({ ...prev, photoUrl: dataUrl }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Photo upload failed.');
    }
  };

  const handleCreateTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const created = await teamApi.create(teamForm);
      setTeam((prev) => [...prev, created]);
      setTeamForm({
        name: '',
        designation: 'Founder & CEO',
        thought: '',
        photoUrl: '',
        order: team.length + 2,
        isPublished: true,
      });
      notify('Team member added.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add team member.');
    }
  };

  const inputCls =
    'w-full rounded-xl border border-white/15 bg-[#050505]/90 px-4 py-2.5 text-sm text-white placeholder-white/30 focus:border-[#06BBD9] focus:outline-none';

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center pt-28">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#06BBD9] border-t-transparent" />
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pt-28 pb-24 sm:px-8 lg:px-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/[0.12] bg-[#080D1B]/70 p-6 backdrop-blur-2xl sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#06BBD9]">
            Management Command Center
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            Welcome, {adminUser}
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-rose-400/60 hover:text-rose-300 sm:self-auto"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {[
          {
            id: 'orders' as const,
            label: `Orders & Inquiries (${projectOrders.length + orders.length})`,
            icon: ShoppingBag,
          },
          { id: 'services' as const, label: `Services & Offers (${services.length})`, icon: Briefcase },
          { id: 'projects' as const, label: `Projects & Images (${projects.length})`, icon: FolderKanban },
          { id: 'blogs' as const, label: `Blogs & Insights (${blogs.length})`, icon: FileText },
          { id: 'team' as const, label: `Team (${team.length})`, icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all ${
                active
                  ? 'bg-visarg-gradient text-white shadow-[0_0_20px_rgba(8,123,250,0.3)]'
                  : 'border border-white/12 bg-white/[0.03] text-white/75 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          {feedback}
        </div>
      )}
      {error && (
        <div className="mt-6 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      {/* TAB 1: PROJECT ORDERS & INQUIRIES */}
      {activeTab === 'orders' && (
        <div className="mt-8 space-y-8">
          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#06BBD9]">
              Project Orders ({projectOrders.length})
            </h2>
            {projectOrders.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#080D1B]/50 p-8 text-sm text-[#A1A1AA]">
                No project orders placed yet.
              </div>
            ) : (
              projectOrders.map((po) => (
                <div
                  key={po._id}
                  className="rounded-2xl border border-[#06BBD9]/25 bg-[#080D1B]/65 p-6 backdrop-blur-xl"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#087BFA]/20 px-3 py-0.5 font-mono text-xs font-bold text-[#06BBD9]">
                          {po.orderId}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white">
                          {po.projectName}
                        </h3>
                      </div>
                      <p className="text-xs text-[#A1A1AA]">
                        {po.clientName} ({po.phone} • {po.email}) • {po.serviceRequired} • Payment:{' '}
                        <strong className="text-white">{po.paymentOption}</strong> • Budget:{' '}
                        <strong className="text-white">{po.budget}</strong>
                      </p>
                      <p className="pt-1 text-sm text-white/85">{po.projectDescription}</p>
                      <input
                        type="text"
                        defaultValue={po.statusNote}
                        onBlur={async (e) => {
                          const note = e.target.value.trim();
                          if (note === po.statusNote) return;
                          const updated = await projectOrdersApi.update(po._id, po.status, note);
                          setProjectOrders((prev) =>
                            prev.map((x) => (x._id === po._id ? updated : x))
                          );
                          notify('Project status note saved.');
                        }}
                        placeholder="Public status note visible to client..."
                        className="mt-2 w-full max-w-xl rounded-xl border border-white/10 bg-[#050505]/80 px-3 py-2 text-xs text-white focus:border-[#06BBD9] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <select
                        aria-label="Project order status"
                        value={po.status}
                        onChange={async (e) => {
                          const nextStatus = e.target.value as ProjectOrderRecord['status'];
                          const updated = await projectOrdersApi.update(
                            po._id,
                            nextStatus,
                            po.statusNote
                          );
                          setProjectOrders((prev) =>
                            prev.map((x) => (x._id === po._id ? updated : x))
                          );
                          notify('Project order status updated.');
                        }}
                        className="rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#06BBD9]"
                      >
                        <option value="placed">Order Placed</option>
                        <option value="reviewed">Under Review</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="on_hold">On Hold</option>
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          await projectOrdersApi.remove(po._id);
                          setProjectOrders((prev) => prev.filter((x) => x._id !== po._id));
                          notify('Project order deleted.');
                        }}
                        aria-label="Delete project order"
                        className="rounded-xl border border-white/10 p-2 text-white/60 hover:border-rose-400/50 hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
              General Inquiries ({orders.length})
            </h2>
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#080D1B]/50 p-8 text-center text-sm text-[#A1A1AA]">
                No general project inquiries yet.
              </div>
            ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="rounded-2xl border border-white/[0.1] bg-[#080D1B]/60 p-6 backdrop-blur-xl"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-lg font-bold text-white">
                        {order.fullName}
                      </h2>
                      <span className="rounded-full border border-[#06BBD9]/35 bg-[#06BBD9]/10 px-3 py-0.5 font-mono text-[11px] uppercase text-[#06BBD9]">
                        {order.serviceRequired}
                      </span>
                    </div>
                    <p className="text-xs text-[#A1A1AA]">
                      {order.email} {order.company ? `• ${order.company}` : ''} • Budget:{' '}
                      <strong className="text-white">{order.budget}</strong> • Timeline:{' '}
                      <strong className="text-white">{order.timeline}</strong>
                    </p>
                    <p className="pt-2 text-sm text-white/85">{order.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      aria-label="Order status"
                      value={order.status}
                      onChange={(e) =>
                        handleOrderStatusChange(
                          order,
                          e.target.value as OrderRecord['status'],
                          order.adminNotes || ''
                        )
                      }
                      className="rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#06BBD9]"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleDeleteOrder(order._id)}
                      aria-label="Delete order"
                      className="rounded-xl border border-white/10 p-2 text-white/60 hover:border-rose-400/50 hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SERVICES & OFFERS */}
      {activeTab === 'services' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateService}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#080D1B]/65 p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-white">
              Add / Update Service &amp; Offer
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                placeholder="Number (e.g. 05)"
                value={serviceForm.number}
                onChange={(e) => setServiceForm((p) => ({ ...p, number: e.target.value }))}
                className={inputCls}
              />
              <select
                value={serviceForm.visualType}
                onChange={(e) =>
                  setServiceForm((p) => ({
                    ...p,
                    visualType: e.target.value as ServiceOfferRecord['visualType'],
                  }))
                }
                className={inputCls}
              >
                <option value="brand">Brand Visual</option>
                <option value="ux">UI/UX Visual</option>
                <option value="engineering">Engineering Visual</option>
                <option value="ai">AI Visual</option>
              </select>
            </div>
            <input
              required
              placeholder="Service Title"
              value={serviceForm.title}
              onChange={(e) => setServiceForm((p) => ({ ...p, title: e.target.value }))}
              className={inputCls}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Offer Badge (e.g. 20% Launch Offer)"
                value={serviceForm.offerBadge}
                onChange={(e) =>
                  setServiceForm((p) => ({ ...p, offerBadge: e.target.value }))
                }
                className={inputCls}
              />
              <input
                placeholder="Pricing Note (optional)"
                value={serviceForm.pricingNote}
                onChange={(e) =>
                  setServiceForm((p) => ({ ...p, pricingNote: e.target.value }))
                }
                className={inputCls}
              />
            </div>
            <textarea
              required
              rows={3}
              placeholder="Service description..."
              value={serviceForm.description}
              onChange={(e) =>
                setServiceForm((p) => ({ ...p, description: e.target.value }))
              }
              className={inputCls}
            />
            <input
              placeholder="Capabilities (comma-separated)"
              value={capabilitiesInput}
              onChange={(e) => setCapabilitiesInput(e.target.value)}
              className={inputCls}
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-visarg-gradient px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              <Plus className="h-4 w-4" />
              <span>Save Service / Offer</span>
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {services.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#080D1B]/50 p-8 text-sm text-[#A1A1AA]">
                No custom services/offers in database yet. Add one on the left to display live offers on the website.
              </div>
            ) : (
              services.map((srv) => (
                <div
                  key={srv._id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#080D1B]/60 p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-[#06BBD9]">{srv.number}</span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {srv.title}
                      </h3>
                      {srv.offerBadge && (
                        <span className="rounded-full bg-[#087BFA]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#06BBD9]">
                          {srv.offerBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-[#A1A1AA]">{srv.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!srv._id) return;
                      await servicesApi.remove(srv._id);
                      setServices((p) => p.filter((x) => x._id !== srv._id));
                      notify('Service deleted.');
                    }}
                    className="rounded-lg p-2 text-white/50 hover:text-rose-300"
                    aria-label="Delete service"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PROJECTS & IMAGES */}
      {activeTab === 'projects' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateProject}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#080D1B]/65 p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-white">
              Add Project &amp; Image
            </h2>
            <input
              required
              placeholder="Project Title"
              value={projectForm.title}
              onChange={(e) => setProjectForm((p) => ({ ...p, title: e.target.value }))}
              className={inputCls}
            />
            <select
              value={projectForm.category}
              onChange={(e) =>
                setProjectForm((p) => ({
                  ...p,
                  category: e.target.value as ProjectRecord['category'],
                }))
              }
              className={inputCls}
            >
              <option value="Brand Identity">Brand Identity</option>
              <option value="Digital Experiences">Digital Experiences</option>
              <option value="Web Applications">Web Applications</option>
              <option value="AI & Innovation">AI &amp; Innovation</option>
            </select>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#06BBD9]/45 bg-[#050505]/70 p-4 text-xs text-[#06BBD9] hover:bg-[#080D1B]">
              <ImagePlus className="h-4 w-4" />
              <span>Upload Project Image (max 1.8 MB)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleProjectImageUpload}
                className="hidden"
              />
            </label>
            <input
              placeholder="Or paste Image URL"
              value={projectForm.imageUrl}
              onChange={(e) => setProjectForm((p) => ({ ...p, imageUrl: e.target.value }))}
              className={inputCls}
            />
            {projectForm.imageUrl && (
              <img
                src={projectForm.imageUrl}
                alt="Project preview"
                className="h-32 w-full rounded-xl object-cover"
              />
            )}
            <textarea
              required
              rows={2}
              placeholder="Short description..."
              value={projectForm.shortDescription}
              onChange={(e) =>
                setProjectForm((p) => ({ ...p, shortDescription: e.target.value }))
              }
              className={inputCls}
            />
            <textarea
              required
              rows={3}
              placeholder="Full overview..."
              value={projectForm.overview}
              onChange={(e) => setProjectForm((p) => ({ ...p, overview: e.target.value }))}
              className={inputCls}
            />
            <input
              placeholder="Deliverables (comma-separated)"
              value={deliverablesInput}
              onChange={(e) => setDeliverablesInput(e.target.value)}
              className={inputCls}
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-visarg-gradient px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              <Plus className="h-4 w-4" />
              <span>Publish Project</span>
            </button>
          </form>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:self-start">
            {projects.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-white/10 bg-[#080D1B]/50 p-8 text-sm text-[#A1A1AA]">
                No custom projects saved in database yet.
              </div>
            ) : (
              projects.map((proj) => (
                <div
                  key={proj._id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#080D1B]/60"
                >
                  {proj.imageUrl && (
                    <img
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="h-36 w-full object-cover"
                    />
                  )}
                  <div className="flex items-start justify-between gap-3 p-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#06BBD9]">
                        {proj.category}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold text-white">
                        {proj.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!proj._id) return;
                        await projectsApi.remove(proj._id);
                        setProjects((p) => p.filter((x) => x._id !== proj._id));
                        notify('Project deleted.');
                      }}
                      className="rounded-lg p-1.5 text-white/50 hover:text-rose-300"
                      aria-label="Delete project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 4: BLOGS & INSIGHTS */}
      {activeTab === 'blogs' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateBlog}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#080D1B]/65 p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-white">
              Publish Blog / Insight
            </h2>
            <input
              required
              placeholder="Article Title"
              value={blogForm.title}
              onChange={(e) => setBlogForm((p) => ({ ...p, title: e.target.value }))}
              className={inputCls}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={blogForm.category}
                onChange={(e) =>
                  setBlogForm((p) => ({
                    ...p,
                    category: e.target.value as BlogPostRecord['category'],
                  }))
                }
                className={inputCls}
              >
                <option value="Design">Design</option>
                <option value="Technology">Technology</option>
                <option value="AI">AI</option>
                <option value="Business">Business</option>
                <option value="Digital Innovation">Digital Innovation</option>
              </select>
              <input
                placeholder="Reading time (e.g. 5 min read)"
                value={blogForm.readingTime}
                onChange={(e) =>
                  setBlogForm((p) => ({ ...p, readingTime: e.target.value }))
                }
                className={inputCls}
              />
            </div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#06BBD9]/45 bg-[#050505]/70 p-3 text-xs text-[#06BBD9] hover:bg-[#080D1B]">
              <ImagePlus className="h-4 w-4" />
              <span>Upload Cover Image (optional)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleBlogImageUpload}
                className="hidden"
              />
            </label>
            <textarea
              required
              rows={2}
              placeholder="Short excerpt..."
              value={blogForm.excerpt}
              onChange={(e) => setBlogForm((p) => ({ ...p, excerpt: e.target.value }))}
              className={inputCls}
            />
            <textarea
              required
              rows={5}
              placeholder="Article paragraphs (separate paragraphs with new lines)..."
              value={blogBodyInput}
              onChange={(e) => setBlogBodyInput(e.target.value)}
              className={inputCls}
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-visarg-gradient px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              <Plus className="h-4 w-4" />
              <span>Publish Article</span>
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {blogs.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#080D1B]/50 p-8 text-sm text-[#A1A1AA]">
                No custom blog articles published in database yet.
              </div>
            ) : (
              blogs.map((blog) => (
                <div
                  key={blog._id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#080D1B]/60 p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase text-[#06BBD9]">
                      {blog.category} • {blog.readingTime}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {blog.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#A1A1AA]">{blog.excerpt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!blog._id) return;
                      await blogsApi.remove(blog._id);
                      setBlogs((p) => p.filter((x) => x._id !== blog._id));
                      notify('Blog deleted.');
                    }}
                    className="rounded-lg p-2 text-white/50 hover:text-rose-300"
                    aria-label="Delete blog"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 5: TEAM MEMBERS */}
      {activeTab === 'team' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateTeamMember}
            className="space-y-4 rounded-2xl border border-white/10 bg-[#080D1B]/65 p-6 lg:col-span-5"
          >
            <h2 className="font-display text-lg font-bold text-white">
              Add Team Member
            </h2>
            <input
              required
              placeholder="Full Name"
              value={teamForm.name}
              onChange={(e) => setTeamForm((p) => ({ ...p, name: e.target.value }))}
              className={inputCls}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={teamForm.designation}
                onChange={(e) =>
                  setTeamForm((p) => ({ ...p, designation: e.target.value }))
                }
                className={inputCls}
              >
                <option value="Founder & CEO">Founder &amp; CEO</option>
                <option value="Sketch Artist">Sketch Artist</option>
                <option value="Core Team Head">Core Team Head</option>
              </select>
              <input
                type="number"
                min={1}
                placeholder="Display Order"
                value={teamForm.order}
                onChange={(e) =>
                  setTeamForm((p) => ({ ...p, order: Number(e.target.value) || 1 }))
                }
                className={inputCls}
              />
            </div>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#06BBD9]/45 bg-[#050505]/70 p-4 text-xs text-[#06BBD9] hover:bg-[#080D1B]">
              <ImagePlus className="h-4 w-4" />
              <span>Upload Photo (max 1.8 MB)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleTeamPhotoUpload}
                className="hidden"
              />
            </label>
            <input
              placeholder="Or paste Photo URL"
              value={teamForm.photoUrl}
              onChange={(e) => setTeamForm((p) => ({ ...p, photoUrl: e.target.value }))}
              className={inputCls}
            />
            {teamForm.photoUrl && (
              <img
                src={teamForm.photoUrl}
                alt="Team preview"
                className="h-32 w-full rounded-xl object-cover"
              />
            )}
            <textarea
              required
              rows={3}
              placeholder="Their personal thought / quote..."
              value={teamForm.thought}
              onChange={(e) => setTeamForm((p) => ({ ...p, thought: e.target.value }))}
              className={inputCls}
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-visarg-gradient px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              <Plus className="h-4 w-4" />
              <span>Save Team Member</span>
            </button>
          </form>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:self-start">
            {team.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-white/10 bg-[#080D1B]/50 p-8 text-sm text-[#A1A1AA]">
                No custom team members saved yet. Adding members here replaces the default About section placeholders.
              </div>
            ) : (
              team.map((member) => (
                <div
                  key={member._id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#080D1B]/60"
                >
                  {member.photoUrl && (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="h-36 w-full object-cover"
                    />
                  )}
                  <div className="flex items-start justify-between gap-3 p-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-[#06BBD9]">
                        {member.designation}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold text-white">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs italic text-[#A1A1AA]">
                        &ldquo;{member.thought}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!member._id) return;
                        await teamApi.remove(member._id);
                        setTeam((p) => p.filter((x) => x._id !== member._id));
                        notify('Team member removed.');
                      }}
                      className="rounded-lg p-1.5 text-white/50 hover:text-rose-300"
                      aria-label="Delete team member"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}
