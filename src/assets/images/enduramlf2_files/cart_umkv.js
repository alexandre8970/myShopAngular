
var ShoeSizeMe_cart = (function() {
  'use strict';

  let public_function_wrapper;

  let sendCart,trackOnLoad,trackCart,init;

  let util,store,analytics,api;

  let ssm_data = {
    hashedCart:null
  };
  let settings= {
    host:"https://shoesize.me",
    cookies:{
      sid:"ssm_sid"
    }
  }


  api = {
    params:{
      shop: ()=>{
        return `shopid=${ssm_data.urlParams.shopid}`;
      },
      sid:(url)=>{
        let sid = store.getData(settings.cookies.sid);
        if (sid !== null) url += '&sid=' + sid;
        return url;
      }
    },
    config: async ()=>{
      let shopQuery = api.params.shop();
      let requestURL = `/api/config?${shopQuery}`;
      return await util.getData(requestURL);
    },
    getConfig: async function(){
      let configResponse = await api.config();
      if(configResponse.error || !configResponse.hasOwnProperty('config')) return;
      if(configResponse.config.plugin_enabled === false) return;
      return configResponse;
    }
  }



  analytics = {
    containers:["GTM-K9RFQD5"],
    loadGTM: () =>{
      if(ssm_data.config.gtm_container !== ""){
				analytics.containers.push(ssm_data.config.gtm_container);
			}
      let body = document.body;
      for(const container of analytics.containers){
        let script = document.createElement('script');
        script.type = 'text/javascript';
        script.id=`ssm_container_${container}`
        script.innerHTML = "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','"+container+"');";
        body.appendChild(script);
      }
    }
  }

  store = {
    getData:(key)=>{
      let storage = ssm_data.tokens[settings.cookies[key]];
      if(util.hasData(storage)) return storage;

      storage = store.getStorage(key);
      if(util.hasData(storage)) return storage;

      storage = util.readCookie(key);
      if(util.hasData(storage)) return storage;

      return null;
    },

    getStorage:(key) =>{
      const keyVersion = `${key}_${settings.cookiesOptions.version}`;
      let storage = localStorage.getItem(keyVersion);
      if(util.hasData(storage)) return storage;

      storage = sessionStorage.getItem(keyVersion);
      if(util.hasData(storage)) return storage;

      return null;
    },
  };


  util = {
    digestMessage: async(message)=>{
      const encoder = new TextEncoder();
      const data = encoder.encode(message);
      const hash = await crypto.subtle.digest('SHA-256', data);
      var binary = '';
      var bytes = new Uint8Array( hash );
      var len = bytes.byteLength;
      for (var i = 0; i < len; i++) {
          binary += String.fromCharCode( bytes[ i ] );
      }
      return window.btoa( binary );
    },
    getStoredConfig:()=>{
      return ssm_data
    },
    getUrlParams:()=>{
      const scripDOM = document.querySelector('script[src*="/plugin/cart.js?shopid"]');
      const url = scripDOM.getAttribute('src')
      const splitURL = url.substring(url.indexOf('?') + 1);
      const arrayParams = splitURL.split('&');
      ssm_data.urlParams = util.arraytoObject(arrayParams);
    },
    arraytoObject:(arrayParams) => {
      let obj= {};
      for (var i = 0; i < arrayParams.length; i++) {
        var vals = arrayParams[i].split('=');
        const newKey = vals[0];
        obj[newKey] = vals[1];
      }
      return obj;
    },

    hasData: (data) =>{
      return (typeof data !== 'undefined' && data !== 'undefined'  && data !== null && data !== '' && data !== '[object Object]');
    },
    readCookie:  (cname) =>{
      let name = `${cname}_${settings.cookiesOptions.version}=`;
      let ca = document.cookie.split(';');
      for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1);
        if (c.indexOf(name) == 0) return c.substring(name.length, c.length);
      }
      return "";
    },
    getData:async (url,notJSON) => {
      let options = {
        headers: {
          'Accept':(notJSON)?'*/*':'application/vnd.ssm.v4'
        },
      }
      try{
        if(typeof url === 'undefined') throw new Error('empty URL');
        let reqUrl = (url.startsWith('https'))? url:`${settings.host}${url}`;
        let response = await fetch(reqUrl,options);
        if(!response.ok) throw new Error(response.status);
        const type =  (notJSON)? 'text' : 'json';
        const data = await response[type]();
        return data;
      }catch(e){
        return {error:true};
      }
    },
    createXHRObject:()=> {
      if (window.ActiveXObject) {
        return new ActiveXObject("Microsoft.XMLHTTP");
      }else if (window.XMLHttpRequest) {
        return new XMLHttpRequest();
      }
    },
    getCookie: (cname)=> {
      var cookieVersion = "4";
      var storage = localStorage.getItem(cname + "_" + cookieVersion);
      if(storage !== null) return storage;
      var name = cname + "_" + cookieVersion + "=";
      var ca = document.cookie.split(';');
      for(var i=0; i<ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0)==' ') c = c.substring(1);
        if (c.indexOf(name) == 0) return c.substring(name.length,c.length);
      }
      return "";
    }
  }

  trackOnLoad = ()=>{
    const scriptURL = document.querySelector('script[src*="https://shoesize.me/plugin/cart"]');
    if(scriptURL === null) return true;
    const scriptSrc = scriptURL.src;
    return (scriptSrc.indexOf("trackonload=false") !== -1 )? false: true;
  };

  sendCart = ()=>{
    var json = JSON.stringify(ShoeSizeShoppingCart);
    var xmlHttp = util.createXHRObject();
    xmlHttp.open("POST", "https://shoesize.me/api/others/cart", true);
    xmlHttp.setRequestHeader("Content-Type","application/json");
    xmlHttp.setRequestHeader("Accept", "application/vnd.ssm.v4");
    xmlHttp.send(json);
  }

  trackCart = async()=>{
    var uuid = util.getCookie("ssm_sid");
    if(uuid=="") return;
    ShoeSizeShoppingCart['ssm_sid'] = uuid;
    try{
      for(var shoe in ShoeSizeShoppingCart.purchases){
        ShoeSizeShoppingCart.purchases[shoe].size = String(ShoeSizeShoppingCart.purchases[shoe].size).replace(',','.')
      }
      const purchasesString = JSON.stringify(ShoeSizeShoppingCart.purchases);
      const hashedCart =  await util.digestMessage(purchasesString)
      if(ssm_data.hashedCart !== hashedCart){
        sendCart();
        ssm_data.hashedCart = hashedCart;
      }
    }catch(e){}
  }

  init = async()=>{
    const trackCartOnInit = trackOnLoad();
    if(trackCartOnInit){
      await trackCart();
    }

    util.getUrlParams();
    const configData =  await api.getConfig();
    ssm_data.sid =  configData.sid;
    ssm_data.config =  configData.config;
    analytics.loadGTM();
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event:"ShoeAI Cart Confirmation",shoeAI:{cart:ShoeSizeShoppingCart}});

  }

  public_function_wrapper = {
    trackCart:trackCart,
    getStoredConfig: util.getStoredConfig()
  };

  init();

  return public_function_wrapper;

})();

