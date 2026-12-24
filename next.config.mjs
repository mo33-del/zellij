const nextConfig = {
  devIndicators: false,
  agentRules: false,
  async redirects(){
    return [{source:'/index.html',destination:'/',permanent:true}];
  }
};
export default nextConfig;
