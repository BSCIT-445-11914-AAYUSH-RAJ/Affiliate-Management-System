import React, { useState } from "react";

const IpWhitelist = () => {
  const [isWhitelistEnabled, setIsWhitelistEnabled] = useState(false);
  const [ipAddresses, setIpAddresses] = useState([
    { id: 1, ip: "147.93.78.129", label: "Whitelist", dateAdded: "2026-01-15", status: "active" },
    { id: 2, ip: "192.168.1.100", label: "Office Network", dateAdded: "2026-01-10", status: "active" },
    { id: 3, ip: "10.0.0.55", label: "VPN Access", dateAdded: "2026-01-05", status: "active" },
    { id: 4, ip: "172.16.254.1", label: "Admin Access", dateAdded: "2023-12-28", status: "inactive" },
    { id: 5, ip: "203.0.113.195", label: "API Server", dateAdded: "2023-12-20", status: "active" },
  ]);

  const [newIp, setNewIp] = useState({
    ip: "",
    label: ""
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filter IP addresses
  const filteredIpAddresses = ipAddresses.filter(ip => {
    const matchesSearch = ip.ip.includes(searchTerm) || ip.label.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || ip.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Stats calculation
  const stats = {
    total: ipAddresses.length,
    active: ipAddresses.filter(ip => ip.status === "active").length,
    inactive: ipAddresses.filter(ip => ip.status === "inactive").length
  };

  const handleToggleStatus = () => {
    const newStatus = !isWhitelistEnabled;
    setIsWhitelistEnabled(newStatus);
    alert(`IP Whitelist ${newStatus ? "enabled" : "disabled"} successfully!`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!newIp.ip || !newIp.label) {
      alert("Please fill in both IP Address and Label fields");
      return;
    }

    // Basic IP validation
    const ipPattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    if (!ipPattern.test(newIp.ip)) {
      alert("Please enter a valid IP address");
      return;
    }

    // Check for duplicate IP
    const isDuplicate = ipAddresses.some(ip => ip.ip === newIp.ip);
    if (isDuplicate) {
      alert("This IP address is already in the whitelist");
      return;
    }

    const newEntry = {
      id: ipAddresses.length + 1,
      ip: newIp.ip,
      label: newIp.label,
      dateAdded: new Date().toISOString().split('T')[0],
      status: "active"
    };

    setIpAddresses([...ipAddresses, newEntry]);
    alert("IP Address added to whitelist successfully!");
    
    // Reset form
    setNewIp({ ip: "", label: "" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to remove this IP address from the whitelist?")) {
      setIpAddresses(ipAddresses.filter(ip => ip.id !== id));
      alert("IP Address removed successfully!");
    }
  };

  const handleToggleIpStatus = (id) => {
    setIpAddresses(ipAddresses.map(ip => 
      ip.id === id ? { ...ip, status: ip.status === "active" ? "inactive" : "active" } : ip
    ));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewIp(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 md:p-6">
        {/* Header Section */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">IP Whitelist Management</h1>
          <p className="text-gray-600 mt-1">Manage IP addresses allowed to access the system</p>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="p-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex items-center mb-4 md:mb-0">
                <div className={`w-3 h-3 rounded-full mr-3 ${isWhitelistEnabled ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">IP Whitelist Status</h3>
                  <p className="text-sm text-gray-600">
                    Currently: <span className={`font-medium ${isWhitelistEnabled ? 'text-green-600' : 'text-red-600'}`}>
                      {isWhitelistEnabled ? "ENABLED" : "DISABLED"}
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsWhitelistEnabled(true)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition duration-150 ${
                    isWhitelistEnabled
                      ? 'bg-green-600 text-white'
                      : 'bg-green-100 text-green-700 hover:bg-green-200'
                  }`}
                >
                  Turn On
                </button>
                <button
                  onClick={() => setIsWhitelistEnabled(false)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition duration-150 ${
                    !isWhitelistEnabled
                      ? 'bg-red-600 text-white'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  Turn Off
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total IPs</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active IPs</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.active}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Inactive IPs</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.inactive}</p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Add IP Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="p-5 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">Add New IP Address</h2>
          </div>
          <form onSubmit={handleSubmit} className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  IP Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="ip"
                  placeholder="Enter IP Address (e.g., 192.168.1.1)"
                  value={newIp.ip}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  required
                />
                <p className="mt-1 text-xs text-gray-500">Format: xxx.xxx.xxx.xxx (0-255 each)</p>
              </div>
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Label <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="label"
                  placeholder="Enter IP Label (e.g., Office Network)"
                  value={newIp.label}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                  required
                />
                <p className="mt-1 text-xs text-gray-500">Descriptive name for this IP address</p>
              </div>
            </div>
            <div className="mt-6">
              <button
                type="submit"
                className="px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
              >
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add to Whitelist
                </div>
              </button>
            </div>
          </form>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by IP address or label..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active Only</option>
                <option value="inactive">Inactive Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* IP Addresses Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Whitelisted IP Addresses</h2>
              <span className="text-sm text-gray-500">
                {filteredIpAddresses.length} of {ipAddresses.length} IPs
              </span>
            </div>
          </div>

          {filteredIpAddresses.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      IP Address
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Label
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date Added
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredIpAddresses.map((ip) => (
                    <tr key={ip.id} className="hover:bg-gray-50 transition duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 font-mono">{ip.ip}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{ip.label}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{ip.dateAdded}</div>
                        <div className="text-xs text-gray-500">Added</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleIpStatus(ip.id)}
                          className={`px-3 py-1 text-xs font-medium rounded-full transition duration-150 ${
                            ip.status === "active"
                              ? "bg-green-100 text-green-800 hover:bg-green-200"
                              : "bg-red-100 text-red-800 hover:bg-red-200"
                          }`}
                        >
                          {ip.status === "active" ? "Active" : "Inactive"}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleDelete(ip.id)}
                            className="px-3 py-1.5 text-xs font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition duration-150"
                          >
                            Delete
                          </button>
                          <button className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-150">
                            Edit
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No IP addresses found</h3>
              <p className="mt-1 text-gray-500">Add your first IP address to the whitelist above.</p>
            </div>
          )}
        </div>

        {/* Security Notice */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.998-.833-2.732 0L4.347 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <h4 className="text-sm font-medium text-yellow-800">Security Guidelines</h4>
              <ul className="mt-1 text-sm text-yellow-700 space-y-1">
                <li>• Only whitelist IPs from trusted networks and locations</li>
                <li>• Regularly review and remove unused IP addresses</li>
                <li>• Use descriptive labels to identify each IP address</li>
                <li>• Disable whitelist when not in use for better security</li>
                <li>• Consider using IP ranges for office networks instead of single IPs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IpWhitelist;