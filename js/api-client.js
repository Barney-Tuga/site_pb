(function(){
  const API_URL = window.PUBLIC_API_URL || 'http://localhost:3000/api';

  class ApiClient {
    constructor(){
      try{
        this.token = localStorage.getItem('access_token');
        this.refreshToken = localStorage.getItem('refresh_token');
      }catch(_){/* ignore */}
    }

    async request(endpoint, options={}){
      const headers = Object.assign({ 'Content-Type': 'application/json' }, options.headers || {});
      if(this.token) headers['Authorization'] = `Bearer ${this.token}`;
      const resp = await fetch(`${API_URL}${endpoint}`, Object.assign({}, options, { headers }));
      const data = await resp.json().catch(()=>({}));
      if(!resp.ok){
        if(resp.status === 401 && this.refreshToken){
          try {
            await this.refresh();
            return this.request(endpoint, options);
          } catch(e){ /* fallthrough */ }
        }
        const msg = data && (data.message || data.error) || `HTTP ${resp.status}`;
        throw new Error(msg);
      }
      return data;
    }

    async login(email, password){
      const data = await this.request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      if(data && data.session){ this.setTokens(data.session); }
      return data;
    }

    async signup(email, password, name, phone){
      const data = await this.request('/auth/signup', { method: 'POST', body: JSON.stringify({ email, password, name, phone }) });
      if(data && data.session){ this.setTokens(data.session); }
      return data;
    }

    async refresh(){
      if(!this.refreshToken) throw new Error('No refresh token');
      const data = await this.request('/auth/refresh', { method: 'POST', body: JSON.stringify({ refresh_token: this.refreshToken }) });
      if(data && data.session){ this.setTokens(data.session); }
      return data;
    }

    logout(){
      try{
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }catch(_){/* ignore */}
      this.token = null; this.refreshToken = null;
      return this.request('/auth/logout', { method: 'POST' }).catch(()=>{});
    }

    // Public
    getProducts(params={}){
      const qs = new URLSearchParams(params).toString();
      return this.request(`/client/products${qs?`?${qs}`:''}`);
    }
    getCategories(){ return this.request('/client/categories'); }
    contact(payload){ return this.request('/client/contact', { method:'POST', body: JSON.stringify(payload) }); }

    // Protected (client)
    getMyOrders(){ return this.request('/client/orders'); }
    createOrder(payload){ return this.request('/client/orders', { method:'POST', body: JSON.stringify(payload) }); }

    setTokens(session){
      this.token = session.access_token;
      this.refreshToken = session.refresh_token;
      try{
        localStorage.setItem('access_token', this.token);
        localStorage.setItem('refresh_token', this.refreshToken);
      }catch(_){/* ignore */}
    }

    isAuthenticated(){ return !!this.token; }
  }

  window.api = new ApiClient();
})();
