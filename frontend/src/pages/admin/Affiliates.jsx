
// export default Affiliates;
import React, { useState, useEffect } from "react";
import { 
  Ban, 
  CheckCircle, 
  Trash2, 
  Eye, 
  EyeOff, 
  User, 
  Mail, 
  CreditCard,
  Filter,
  Search,
  MoreVertical,
  Shield,
  AlertCircle,
  RefreshCw,
  Download,
  TrendingUp,
  Users,
  DollarSign,
  Activity
} from "lucide-react";
import axios from "axios";
const BACKEND_API = import.meta.env.VITE_BACKEND_API_URL;
const Affiliates = () => {
  const [affiliates, setAffiliates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showPassword, setShowPassword] = useState({});
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    banned: 0,
    totalEarnings: 0
  });

  
  const STATUS = {
  ACTIVE: 1,
  BANNED: 4
};


  // Fetch affiliates from API
const fetchAffiliates = async () => {
  try {
    setLoading(true);

    const response = await axios.get(
      `${BACKEND_API}/api/admin/affiliates`
    );

    const affiliates = response.data.affiliates;

    console.log("Affiliates:", affiliates);

    setAffiliates(affiliates);

    // Stats (numeric status from API)
  const activeCount = affiliates.filter(a => a.status === STATUS.ACTIVE).length;
const bannedCount = affiliates.filter(a => a.status === STATUS.BANNED).length;

setStats({
  total: affiliates.length,
  active: activeCount,
  banned: bannedCount
});


  } catch (err) {
    console.error("Failed to fetch affiliates:", err);
    setError(
      err.response?.data?.message || "Failed to load affiliates"
    );
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchAffiliates();
  }, []);


 
  // Toggle password visibility
  const togglePasswordVisibility = (id) => {
    setShowPassword(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Ban/Unban affiliate via API
 const toggleBan = async (id) => {
  try {
    const affiliate = affiliates.find(aff => aff.id === id);
    if (!affiliate) return;

    const newStatus =
      affiliate.status === STATUS.ACTIVE
        ? STATUS.BANNED
        : STATUS.ACTIVE;

    await axios.put(
      `${BACKEND_API}/api/admin/affiliates/${id}`,
      { status: newStatus }
    );

    // Update UI
    setAffiliates(prev =>
      prev.map(aff =>
        aff.id === id ? { ...aff, status: newStatus } : aff
      )
    );

    // Update stats safely
    setStats(prev => ({
      ...prev,
      active:
        newStatus === STATUS.ACTIVE ? prev.active + 1 : prev.active - 1,
      banned:
        newStatus === STATUS.BANNED ? prev.banned + 1 : prev.banned - 1
    }));

  } catch (err) {
    console.error("Failed to update status:", err);
    alert("Failed to update affiliate status");
  }
};

  // Remove affiliate via API
  const removeAffiliate = async (id) => {
    if (!window.confirm("Are you sure you want to remove this affiliate?")) return;
    
    try {
      const response = await fetch(`YOUR_API_ENDPOINT/affiliates/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to delete affiliate');
      
      // Remove from local state
      const removedAff = affiliates.find(aff => aff.id === id);
      setAffiliates(prev => prev.filter(aff => aff.id !== id));
      
   setStats({
  total: affiliates.length,
  active: activeCount,
  banned: bannedCount,
  totalEarnings: 0
});


      
    } catch (err) {
      console.error("Failed to delete affiliate:", err);
      alert("Failed to delete affiliate");
    }
  };




  // Filter affiliates based on search and status
const filteredAffiliates = affiliates.filter(aff => {
  const matchesSearch =
    aff.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    aff.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(aff.chat_id || "").includes(searchTerm);

  const matchesStatus =
    statusFilter === "all" || aff.status === Number(statusFilter);

  return matchesSearch && matchesStatus;
});

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Telegram ID', 'Payment', 'Status', 'Earnings', 'Conversions'];
    const csvData = affiliates.map(aff => [
      aff.id,
      aff.full_name,
      aff.email,
      aff.chat_id,
      aff.payment,
      aff.status,
      aff.earnings,
      aff.conversions
    ]);
    
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'affiliates.csv';
    a.click();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-purple-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Loading affiliates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen dark:bg-gray-900  bg-white flex items-center justify-center">
        <div className="text-center p-8 bg-gray-800 rounded-xl">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Error Loading Data</h2>
          <p className="text-gray-300 mb-4">{error}</p>
          <button
            onClick={fetchAffiliates}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold  mb-2">Affiliate Management</h1>
            <p className="text-gray-400">Manage your affiliate partners and track their performance</p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <button
              onClick={fetchAffiliates}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              onClick={exportToCSV}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="border rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-700 text-sm">Total Affiliates</p>
                <p className="text-3xl font-bold  mt-2">{stats.total}</p>
              </div>
              <Users className="w-10 h-10 text-purple-500" />
            </div>
          </div>
          
          <div className="border rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active</p>
                <p className="text-3xl font-bold text-green-500 mt-2">{stats.active}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
          </div>
          
          <div className="border rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Banned</p>
                <p className="text-3xl font-bold text-red-500 mt-2">{stats.banned}</p>
              </div>
              <Ban className="w-10 h-10 text-red-500" />
            </div>
          </div>
          
          <div className="border rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Earnings</p>
                <p className="text-3xl font-bold text-yellow-500 mt-2">{(stats.totalEarnings || 0).toLocaleString()}
</p>
              </div>
            
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="border   border-gray-700 rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, email, or Telegram ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
             <select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
>
  <option value="all">All Status</option>
  <option value="1">Active</option>
  <option value="4">Banned</option>
</select>

              
              <button className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white hover:bg-gray-800 transition-colors flex items-center gap-2">
                <Filter className="w-4 h-4" />
                More Filters
              </button>
            </div>
          </div>
        </div>

        {/* Affiliates Table */}
        <div className="border  border-gray-700 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-900">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Affiliate
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Credentials
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              
              <tbody className="divide-y divide-gray-700">
                {filteredAffiliates.map((aff) => (
                  <tr key={aff.id} className="hover:bg-gray-750 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center mr-3">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-black">{aff.full_name}</p>
                          <p className="text-sm text-gray-400">ID: {aff.id}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-black">{aff.email}</span>
                        </div>
                      
                       
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Earnings:</span>
                          <span className="font-semibold text-green-500">{aff.earnings}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Conversions:</span>
                          <span className="font-semibold text-white">{aff.conversions}</span>
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-300">{aff.payment}</span>
                      </div>
                    </td>
                    
                   <td className="px-6 py-4">
  <div
    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${
      aff.status === STATUS.ACTIVE
        ? "bg-green-500/10 text-green-400"
        : "bg-red-500/10 text-red-400"
    }`}
  >
    {aff.status === STATUS.ACTIVE ? (
      <CheckCircle className="w-4 h-4" />
    ) : (
      <Ban className="w-4 h-4" />
    )}
    <span className="text-sm font-medium">
      {aff.status === STATUS.ACTIVE ? "Active" : "Banned"}
    </span>
  </div>
</td>

                    
                  <td className="px-6 py-4">
  <div
    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${
      aff.status === STATUS.ACTIVE
        ? "bg-green-500/10 text-green-400"
        : "bg-red-500/10 text-red-400"
    }`}
  >
    {aff.status === STATUS.ACTIVE ? (
      <CheckCircle className="w-4 h-4" />
    ) : (
      <Ban className="w-4 h-4" />
    )}
    <span className="text-sm font-medium">
      {aff.status === STATUS.ACTIVE ? "Active" : "Banned"}
    </span>
  </div>
</td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Empty State */}
          {filteredAffiliates.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 bg-gray-900 rounded-full flex items-center justify-center">
                <Users className="w-10 h-10 text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No affiliates found</h3>
              <p className="text-gray-400">
                {searchTerm || statusFilter !== "all" 
                  ? "Try changing your search or filter criteria"
                  : "No affiliates have been added yet"}
              </p>
            </div>
          )}
          
          {/* Table Footer */}
          {filteredAffiliates.length > 0 && (
            <div className="px-6 py-4 b border-t border-gray-700">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">
                  Showing <span className="font-semibold text-white">{filteredAffiliates.length}</span> of{" "}
                  <span className="font-semibold text-white">{affiliates.length}</span> affiliates
                </p>
                <div className="flex items-center gap-4">
                  <button className="px-4 py-2 text-sm text-gray-400 hover:text-white">
                    Previous
                  </button>
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 bg-purple-600 text-white rounded-lg">1</button>
                  </div>
                  <button className="px-4 py-2 text-sm text-gray-400 hover:text-white">
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Affiliates;