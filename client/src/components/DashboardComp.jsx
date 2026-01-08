import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import {
  HiAnnotation,
  HiArrowNarrowUp,
  HiDocumentText,
  HiOutlineUserGroup,
  HiRefresh,
  HiChartBar,
  HiEye,
  HiLightningBolt,
  HiBell,
  HiSearch,
  HiSun,
  HiMoon,
  HiDownload,
} from 'react-icons/hi';
import { Button, Table, Spinner, Tooltip } from 'flowbite-react';
import { Link } from 'react-router-dom';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, ChartTooltip, Legend);

export default function DashboardComp() {
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [posts, setPosts] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalPosts, setTotalPosts] = useState(0);
  const [totalComments, setTotalComments] = useState(0);
  const [lastMonthUsers, setLastMonthUsers] = useState(0);
  const [lastMonthPosts, setLastMonthPosts] = useState(0);
  const [lastMonthComments, setLastMonthComments] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState(0);
  const { currentUser } = useSelector((state) => state.user);
  const controls = useAnimation();

  // Chart data and visibility state
  const [chartData, setChartData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      { label: 'Users', data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], borderColor: 'rgba(59, 130, 246, 0.8)', backgroundColor: 'rgba(59, 130, 246, 0.2)', fill: true, tension: 0.4 },
      { label: 'Posts', data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], borderColor: 'rgba(249, 115, 22, 0.8)', backgroundColor: 'rgba(249, 115, 22, 0.2)', fill: true, tension: 0.4 },
      { label: 'Comments', data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], borderColor: 'rgba(147, 51, 234, 0.8)', backgroundColor: 'rgba(147, 51, 234, 0.2)', fill: true, tension: 0.4 },
    ],
  });
  const [chartVisibility, setChartVisibility] = useState({ Users: true, Posts: true, Comments: true });

  useEffect(() => {
    const fetchData = async () => {
      if (!currentUser?.isAdmin) return;
      try {
        setRefreshing(true);
        const [usersRes, postsRes, commentsRes] = await Promise.all([
          fetch('/api/user/getusers?limit=5'),
          fetch('/api/post/getposts?limit=5'),
          fetch('/api/comment/getcomments?limit=5'),
        ]);
        const usersData = await usersRes.json();
        const postsData = await postsRes.json();
        const commentsData = await commentsRes.json();

        if (usersRes.ok) {
          setUsers(usersData.users);
          animateNumber(setTotalUsers, usersData.totalUsers);
          animateNumber(setLastMonthUsers, usersData.lastMonthUsers);
          updateChartData('Users', usersData.totalUsers);
          setNotifications((prev) => prev + usersData.lastMonthUsers);
        }
        if (postsRes.ok) {
          setPosts(postsData.posts);
          animateNumber(setTotalPosts, postsData.totalPosts);
          animateNumber(setLastMonthPosts, postsData.lastMonthPosts);
          updateChartData('Posts', postsData.totalPosts);
          setNotifications((prev) => prev + postsData.lastMonthPosts);
        }
        if (commentsRes.ok) {
          setComments(commentsData.comments);
          animateNumber(setTotalComments, commentsData.totalComments);
          animateNumber(setLastMonthComments, commentsData.lastMonthComments);
          updateChartData('Comments', commentsData.totalComments);
          setNotifications((prev) => prev + commentsData.lastMonthComments);
        }
      } catch (error) {
        console.error(error.message);
      } finally {
        setIsLoading(false);
        setRefreshing(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [currentUser]);

  const animateNumber = (setter, target) => {
    let start = 0;
    const duration = 1500;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = target / steps;

    const animate = () => {
      start += increment;
      if (start < target) {
        setter(Math.floor(start));
        requestAnimationFrame(animate);
      } else {
        setter(target);
      }
    };
    requestAnimationFrame(animate);
  };

  const updateChartData = (label, newValue) => {
    setChartData((prev) => {
      const updatedDatasets = prev.datasets.map((dataset) => {
        if (dataset.label === label) {
          const newData = [...dataset.data];
          newData[newData.length - 1] = newValue;
          return { ...dataset, data: newData };
        }
        return dataset;
      });
      return { ...prev, datasets: updatedDatasets };
    });
  };

  const handleManualRefresh = async () => {
    setRefreshing(true);
    await controls.start({ rotate: 360, transition: { duration: 0.6 } });
    try {
      const [usersRes, postsRes, commentsRes] = await Promise.all([
        fetch('/api/user/getusers?limit=5'),
        fetch('/api/post/getposts?limit=5'),
        fetch('/api/comment/getcomments?limit=5'),
      ]);
      const usersData = await usersRes.json();
      const postsData = await postsRes.json();
      const commentsData = await commentsRes.json();

      if (usersRes.ok) {
        setUsers(usersData.users);
        animateNumber(setTotalUsers, usersData.totalUsers);
        animateNumber(setLastMonthUsers, usersData.lastMonthUsers);
        updateChartData('Users', usersData.totalUsers);
        setNotifications((prev) => prev + usersData.lastMonthUsers);
      }
      if (postsRes.ok) {
        setPosts(postsData.posts);
        animateNumber(setTotalPosts, postsData.totalPosts);
        animateNumber(setLastMonthPosts, postsData.lastMonthPosts);
        updateChartData('Posts', postsData.totalPosts);
        setNotifications((prev) => prev + postsData.lastMonthPosts);
      }
      if (commentsRes.ok) {
        setComments(commentsData.comments);
        animateNumber(setTotalComments, commentsData.totalComments);
        animateNumber(setLastMonthComments, commentsData.lastMonthComments);
        updateChartData('Comments', commentsData.totalComments);
        setNotifications((prev) => prev + commentsData.lastMonthComments);
      }
    } catch (error) {
      console.error(error.message);
    } finally {
      setRefreshing(false);
      controls.start({ rotate: 0 });
    }
  };

  const toggleChartDataset = (label) => {
    setChartVisibility((prev) => ({ ...prev, [label]: !prev[label] }));
    setChartData((prev) => ({
      ...prev,
      datasets: prev.datasets.map((dataset) =>
        dataset.label === label ? { ...dataset, hidden: !dataset.hidden } : dataset
      ),
    }));
  };

  const handleExport = () => {
    const csvContent = [
      ['Type', 'Total', 'Last Month'],
      ['Users', totalUsers, lastMonthUsers],
      ['Posts', totalPosts, lastMonthPosts],
      ['Comments', totalComments, lastMonthComments],
    ].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'dashboard_data.csv';
    link.click();
  };

  const stats = [
    { id: 'users', title: 'Total Users', value: totalUsers, lastMonth: lastMonthUsers, icon: HiOutlineUserGroup, color: 'bg-blue-500/10', accent: 'text-blue-500' },
    { id: 'comments', title: 'Total Comments', value: totalComments, lastMonth: lastMonthComments, icon: HiAnnotation, color: 'bg-purple-500/10', accent: 'text-purple-500' },
    { id: 'posts', title: 'Total Posts', value: totalPosts, lastMonth: lastMonthPosts, icon: HiDocumentText, color: 'bg-orange-500/10', accent: 'text-orange-500' },
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: theme === 'light' ? '#4B5563' : '#D1D5DB', font: { size: 12 } } },
      tooltip: { backgroundColor: 'rgba(0, 0, 0, 0.8)', titleFont: { size: 14 }, bodyFont: { size: 12 } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: theme === 'light' ? '#6B7280' : '#9CA3AF' } },
      y: { grid: { color: theme === 'light' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)' }, ticks: { color: theme === 'light' ? '#6B7280' : '#9CA3AF' } },
    },
  };

  const filteredUsers = users.filter(user => user.username.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredPosts = posts.filter(post => post.title.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredComments = comments.filter(comment => comment.content.toLowerCase().includes(searchQuery.toLowerCase()));

  if (!currentUser?.isAdmin) {
    return (
      <motion.div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <div className="p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-md border border-gray-200/30 dark:border-gray-700/30 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">Admin Access Required</h2>
          <p className="text-gray-600 dark:text-gray-400">You need admin privileges to view this dashboard.</p>
        </div>
      </motion.div>
    );
  }

  const getCardColors = (categoryName) => {
    switch(categoryName?.toLowerCase()) {
      case 'technology': return 'bg-blue-500/10 text-blue-600';
      case 'gaming': return 'bg-purple-500/10 text-purple-600';
      case 'food': return 'bg-green-500/10 text-green-600';
      case 'travel': return 'bg-amber-500/10 text-amber-600';
      case 'fashion': return 'bg-pink-500/10 text-pink-600';
      case 'sports': return 'bg-red-500/10 text-red-600';
      default: return 'bg-gray-500/10 text-gray-600';
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'bg-gray-50' : 'bg-gray-900'} p-6 transition-colors duration-500`}>
      <motion.div 
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-md p-6 border border-gray-200/30 dark:border-gray-700/30 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_50%)] pointer-events-none"></div>

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 relative z-10">
          <div className="text-center md:text-left">
            <motion.h1 
              className="text-3xl font-bold text-gray-800 dark:text-gray-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Admin Dashboard
            </motion.h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back, {currentUser?.username || 'Admin'}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <motion.div className="relative" whileHover={{ scale: 1.05 }}>
              <HiBell className="w-6 h-6 text-gray-600 dark:text-gray-300" />
              {notifications > 0 && (
                <motion.span 
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {notifications}
                </motion.span>
              )}
            </motion.div>
            <div className="bg-gray-100/50 dark:bg-gray-700/50 rounded-full p-1 flex">
              <motion.button className={`p-2 rounded-full ${viewMode === 'table' ? 'bg-white dark:bg-gray-600 shadow-sm' : ''}`} onClick={() => setViewMode('table')} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <HiChartBar className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </motion.button>
              <motion.button className={`p-2 rounded-full ${viewMode === 'card' ? 'bg-white dark:bg-gray-600 shadow-sm' : ''}`} onClick={() => setViewMode('card')} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <HiEye className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </motion.button>
            </div>
            <Tooltip content="Refresh Data">
              <motion.button className="p-2 bg-gray-100/50 dark:bg-gray-700/50 rounded-full" onClick={handleManualRefresh} disabled={refreshing} animate={controls} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                {refreshing ? <Spinner size="sm" /> : <HiRefresh className="w-5 h-5 text-gray-600 dark:text-gray-300" />}
              </motion.button>
            </Tooltip>
            <motion.button className="p-2 bg-gray-100/50 dark:bg-gray-700/50 rounded-full" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              {theme === 'light' ? <HiMoon className="w-5 h-5 text-gray-600" /> : <HiSun className="w-5 h-5 text-gray-300" />}
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        <motion.div className="mb-8 relative z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="relative max-w-md mx-auto">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search users, posts, comments..."
              className="w-full pl-10 pr-4 py-2 bg-white/50 dark:bg-gray-700/50 border border-gray-200/30 dark:border-gray-700/30 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-gray-100"
            />
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className={`p-6 rounded-2xl ${stat.color} backdrop-blur-md border border-gray-200/30 dark:border-gray-700/30 shadow-sm hover:shadow-md transition-all duration-300`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -3 }}
              onHoverStart={() => setActiveCard(stat.id)}
              onHoverEnd={() => setActiveCard(null)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className={`text-sm font-medium ${stat.accent} uppercase tracking-wide`}>{stat.title}</h3>
                  <motion.span className="text-4xl font-bold text-gray-800 dark:text-gray-100 mt-2 block" animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}>
                    {stat.value}
                  </motion.span>
                </div>
                <motion.div className={`${stat.color.replace('10', '20')} p-3 rounded-full`} whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                  <stat.icon className={`w-6 h-6 ${stat.accent}`} />
                </motion.div>
              </div>
              <motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + index * 0.1 }}>
                <div className="flex items-center gap-2 text-green-500">
                  <HiArrowNarrowUp className="w-4 h-4" />
                  <span className="text-sm">{stat.lastMonth}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">New in last month</p>
                {activeCard === stat.id && (
                  <motion.div className="mt-4 pt-3 border-t border-gray-200/50 dark:border-gray-700/50" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }}>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Growth: <span className="font-medium text-green-500">{((stat.lastMonth / (stat.value - stat.lastMonth)) * 100).toFixed(1)}%</span>
                    </p>
                    <motion.div whileHover={{ scale: 1.05 }} className="mt-2">
                      <Button size="xs" color="gray" className="w-full bg-gray-100/50 dark:bg-gray-700/50" pill>
                        <Link to={`/dashboard?tab=${stat.id}`} className="flex items-center gap-1">
                          <span>View Details</span>
                          <HiLightningBolt className="w-4 h-4" />
                        </Link>
                      </Button>
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Live Chart Section */}
        <motion.div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-200/30 dark:border-gray-700/30 p-6 mb-8 relative z-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Activity Trends</h2>
            <div className="flex gap-2">
              {['Users', 'Posts', 'Comments'].map((label) => (
                <motion.button
                  key={label}
                  className={`px-3 py-1 rounded-full text-xs ${chartVisibility[label] ? 'bg-blue-500/20 text-blue-600' : 'bg-gray-100/50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300'}`}
                  onClick={() => toggleChartDataset(label)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="h-64">
            <Line data={chartData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
          <AnimatePresence mode="wait">
            {viewMode === 'table' ? (
              <>
                <motion.div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-200/30 dark:border-gray-700/30 overflow-hidden" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3 }}>
                  <div className="p-4 flex justify-between items-center border-b border-gray-200/30 dark:border-gray-700/30">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Recent Users</h2>
                    <Button size="xs" color="gray" className="bg-gray-100/50 dark:bg-gray-700/50" pill><Link to="/dashboard?tab=users">See all</Link></Button>
                  </div>
                  <Table hoverable>
                    <Table.Head>
                      <Table.HeadCell>User</Table.HeadCell>
                      <Table.HeadCell>Username</Table.HeadCell>
                    </Table.Head>
                    <Table.Body className="divide-y">
                      {filteredUsers.map((user, index) => (
                        <motion.tr key={user._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.05 }} className="hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-all">
                          <Table.Cell><img src={user.profilePicture} alt={user.username} className="w-10 h-10 rounded-full object-cover shadow-sm" /></Table.Cell>
                          <Table.Cell className="font-medium text-gray-800 dark:text-gray-100">{user.username}</Table.Cell>
                        </motion.tr>
                      ))}
                    </Table.Body>
                  </Table>
                </motion.div>

                <motion.div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-200/30 dark:border-gray-700/30 overflow-hidden" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3, delay: 0.1 }}>
                  <div className="p-4 flex justify-between items-center border-b border-gray-200/30 dark:border-gray-700/30">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Recent Comments</h2>
                    <Button size="xs" color="gray" className="bg-gray-100/50 dark:bg-gray-700/50" pill><Link to="/dashboard?tab=comments">See all</Link></Button>
                  </div>
                  <Table hoverable>
                    <Table.Head>
                      <Table.HeadCell>Comment</Table.HeadCell>
                      <Table.HeadCell>Likes</Table.HeadCell>
                    </Table.Head>
                    <Table.Body className="divide-y">
                      {filteredComments.map((comment, index) => (
                        <motion.tr key={comment._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.05 }} className="hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-all">
                          <Table.Cell className="w-full"><p className="line-clamp-2 text-sm text-gray-700 dark:text-gray-200">{comment.content}</p></Table.Cell>
                          <Table.Cell><span className="px-2 py-1 bg-purple-500/10 text-purple-600 rounded-full text-xs font-medium">{comment.numberOfLikes}</span></Table.Cell>
                        </motion.tr>
                      ))}
                    </Table.Body>
                  </Table>
                </motion.div>

                <motion.div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-200/30 dark:border-gray-700/30 overflow-hidden" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3, delay: 0.2 }}>
                  <div className="p-4 flex justify-between items-center border-b border-gray-200/30 dark:border-gray-700/30">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Recent Posts</h2>
                    <Button size="xs" color="gray" className="bg-gray-100/50 dark:bg-gray-700/50" pill><Link to="/dashboard?tab=posts">See all</Link></Button>
                  </div>
                  <Table hoverable>
                    <Table.Head>
                      <Table.HeadCell>Image</Table.HeadCell>
                      <Table.HeadCell>Title</Table.HeadCell>
                      <Table.HeadCell>Category</Table.HeadCell>
                    </Table.Head>
                    <Table.Body className="divide-y">
                      {filteredPosts.map((post, index) => (
                        <motion.tr key={post._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.05 }} className="hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-all">
                          <Table.Cell><img src={post.image} alt={post.title} className="w-16 h-12 rounded-md object-cover shadow-sm" /></Table.Cell>
                          <Table.Cell className="font-medium text-gray-800 dark:text-gray-100 line-clamp-2">{post.title}</Table.Cell>
                          <Table.Cell><span className={`px-2 py-1 rounded-full text-xs font-medium ${getCardColors(post.category)}`}>{post.category}</span></Table.Cell>
                        </motion.tr>
                      ))}
                    </Table.Body>
                  </Table>
                </motion.div>
              </>
            ) : (
              <motion.div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                {filteredUsers.map((user, index) => (
                  <motion.div key={user._id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-200/30 dark:border-gray-700/30 p-5 hover:shadow-md transition-all duration-300" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * index }} whileHover={{ scale: 1.02, y: -3 }}>
                    <div className="flex items-center gap-4">
                      <img src={user.profilePicture} alt={user.username} className="w-12 h-12 rounded-full object-cover shadow-sm" />
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{user.username}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">User</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
                {filteredComments.map((comment, index) => (
                  <motion.div key={comment._id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-200/30 dark:border-gray-700/30 p-5 hover:shadow-md transition-all duration-300" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * (index + users.length) }} whileHover={{ scale: 1.02, y: -3 }}>
                    <p className="text-sm text-gray-700 dark:text-gray-200 line-clamp-3">{comment.content}</p>
                    <span className="mt-2 inline-block px-2 py-1 bg-purple-500/10 text-purple-600 rounded-full text-xs font-medium">{comment.numberOfLikes} likes</span>
                  </motion.div>
                ))}
                {filteredPosts.map((post, index) => (
                  <motion.div key={post._id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-sm border border-gray-200/30 dark:border-gray-700/30 hover:shadow-md transition-all duration-300" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * (index + users.length + comments.length) }} whileHover={{ scale: 1.02, y: -3 }}>
                    <img src={post.image} alt={post.title} className="w-full h-32 object-cover rounded-t-2xl" />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">{post.title}</h3>
                      <span className={`mt-2 inline-block px-2 py-1 rounded-full text-xs font-medium ${getCardColors(post.category)}`}>{post.category}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Export Button */}
        <motion.div className="mt-8 text-center relative z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <Button color="gray" className="bg-gray-100/50 dark:bg-gray-700/50" pill onClick={handleExport}>
            <HiDownload className="w-5 h-5 mr-2" />
            Export Data
          </Button>
        </motion.div>

        {/* Loading Overlay */}
        {isLoading && (
          <motion.div className="absolute inset-0 bg-gray-200/50 dark:bg-gray-800/50 backdrop-blur-sm flex items-center justify-center rounded-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <div className="text-center">
              <Spinner size="lg" color="purple" />
              <p className="mt-2 text-gray-600 dark:text-gray-300">Loading dashboard data...</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}