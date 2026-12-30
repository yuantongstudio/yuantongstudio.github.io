const asset=(()=>{
 const cache=new Map()
 return file=>{
  if(cache.has(file))return cache.get(file)
  const data=document.getElementById('file-'+file)
  if(!data)return 'assets/'+file+((file==='resume.pdf'||file==='resume.png')?'?v=38696a8895':'')
  const b64=data.textContent
  let bytes
  if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(b64)
  else{
   // Avoid allocating millions of one-character elements for the large tour.
   bytes=new Uint8Array((b64.length>>2)*3-(b64.endsWith('==')?2:b64.endsWith('=')?1:0))
   for(let i=0,offset=0;i<b64.length;i+=65536){
    const part=atob(b64.slice(i,i+65536))
    for(let j=0;j<part.length;j++)bytes[offset++]=part.charCodeAt(j)
   }
  }
  const type={gz:'application/gzip',mp4:'video/mp4',mp3:'audio/mpeg',pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',webp:'image/webp'}[file.split('.').pop()]
  const url=URL.createObjectURL(new Blob([bytes],{type}))
  cache.set(file,url);data.remove();return url
 }
})()
for(const img of document.querySelectorAll('[data-asset]'))img.src=asset(img.dataset.asset)
;

(() => {
  function is(e, { calm: t, say: o, skel: n, change: s, drawn: l, reach: r, moved: w, link: E, by: N }) {
    let J = (m) => e.querySelector(m), ke = J(".st"), z = J(".lc"), oe = J("#lp"), O = J("#ls"), he = J("#lt"), Ee = J("#ln"), Ke = J("#lk"), Q = J("#lw"), le = [], A = 0, X = null, B = false, xe = false, Ye = 0, Ht = (m) => Math.floor(m / 60) + ":" + String(Math.floor(m % 60)).padStart(2, "0"), Ce = () => X?.querySelector("video"), Le = "cubic-bezier(.3,.7,.2,1)", et = (m, R) => {
      let D = m.getBoundingClientRect(), ye = R.getBoundingClientRect();
      return D.bottom < 0 || D.top > innerHeight || !ye.width ? null : `translate(${D.left + D.width / 2 - ye.left - ye.width / 2}px,${D.top + D.height / 2 - ye.top - ye.height / 2}px) scale(${D.width / ye.width})`;
    }, k = () => {
      let m = Ce();
      if (!m || !e.open) {
        Ye = 0;
        return;
      }
      !xe && m.duration && (O.value = m.currentTime / m.duration * 1e3), O.style.setProperty("--v", O.value / 10 + "%");
      let R = m.duration ? Ht(m.currentTime) + " / " + Ht(m.duration) : "";
      he.textContent !== R && (he.textContent = R, O.setAttribute("aria-valuetext", R));
      let D = m.paused ? "Play" : "Pause";
      oe.getAttribute("aria-label") !== (labels[D]||D) && o(oe, D), requestAnimationFrame(k);
    };
    function G(m, R) {
      A = (m + le.length) % le.length;
      let D = le[A].firstElementChild, ye = D.tagName === "VIDEO", no = X;
      for (let st of [...ke.children]) st !== no && st.remove();
      X = document.createElement("div"), X.className = "fr"+(D.width < D.height ? " portrait":D.width/D.height>2?" scope":D.width===1600&&D.height===1200?" room":"");
      let Ie = ye ? le[A].querySelector("img") : D, ao = Ie.currentSrc || Ie.src || asset(Ie.dataset.src), Cn = Ie.complete && !!Ie.naturalWidth, He = document.createElement(ye ? "video" : "img"), At = () => He.classList.add("on"), Ge;
      if (ye && D.classList.contains("on") && D.readyState > 1 ? (Ge = document.createElement("canvas"), Ge.width = D.videoWidth, Ge.height = D.videoHeight, Ge.getContext("2d").drawImage(D, 0, 0, Ge.width, Ge.height)) : (Ge = document.createElement("img"), Ge.alt = "", Ge.decoding = "sync", Ge.src = ao, Cn || n(Ge)), He.className = "top", X.append(Ge, He), ye) {
        let st = 0;
        He.muted=W.mute,He.volume=W.vol,He.loop=He.playsInline=true, He.preload = "auto", He.src = asset(D.dataset.full), st && (He.currentTime = st), l(He, At, st), X.onclick = q, He.play().catch(() => {He.muted=true;He.play().catch(()=>{});
        });
      } else He.onclick=event=>zoomFrame(X,He,event),He.alt = D.alt, He.onload = At, He.src = asset(D.dataset.full);
      e.classList.toggle("vid", ye); X.classList.toggle("profile-view", le[A].classList.contains("profile")); X.classList.toggle("lab-model", !!le[A].closest("#brand-b .model"));
      let qn = le[A].dataset.name;
      z.textContent = qn;
      let fe = N(le[A]);
      Q.hidden = !fe, Q.textContent = fe || "", oe.disabled = O.disabled = !ye, ye ? (O.value = 0, O.style.setProperty("--v", "0%")) : (he.textContent = "", (oe.contains(document.activeElement) || O === document.activeElement) && e.focus({ preventScroll: true })), R && !t && z.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240 }), e.setAttribute("aria-label", qn), Ee.textContent = A + 1 + " / " + le.length, no?.querySelector("video")?.pause(), R && no && !t ? (ke.append(X), no.animate([{ transform: "none" }, { transform: `translateX(calc(${-R}*(100% + 24px)))` }], { duration: 380, easing: Le, fill: "forwards" }).finished.catch(() => {
      }).then(() => no.remove())) : ke.replaceChildren(X), ye && !Ye && (Ye = requestAnimationFrame(k)), R && !t && X.animate([{ transform: `translateX(calc(${R}*(100% + 24px)))` }, { transform: "none" }], { duration: 380, easing: Le });
    }
    let q = () => {
      let m = Ce();
      m && (m.paused ? m.play().catch(() => {
      }) : m.pause());
    }, F = (m) => {
      G(A + m, m), w(le[A]), o(Ke, "Copy link");
    }, x = 0;
    Ke.onclick = async () => {
      let m = E(le[A]), R = true;
      try {
        await navigator.clipboard.writeText(m);
      } catch {
        let D = document.createElement("textarea");
        D.value = m, D.style.cssText = "position:fixed;opacity:0", e.append(D), D.select();
        try {
          R = document.execCommand("copy");
        } catch {
          R = false;
        }
        D.remove(), Ke.focus({ preventScroll: true });
      }
      o(Ke, R ? "Link copied" : "Not copied"), clearTimeout(x), x = setTimeout(() => o(Ke, "Copy link"), 1800);
    };
    function y() {
      if (B || !e.open) return;
      let m = () => {
        B = false, Ce()?.pause(), X = null, ke.replaceChildren(), e.close(), le[A]?.focus({ preventScroll: true });
      };
      if (t) return r(le[A]), m();
      B = true, r(le[A]);
      let R = et(le[A], X), D = { duration: 240, easing: Le, fill: "forwards" };
      R && X.animate([{ transform: "none" }, { transform: R }], D);
      let ye = e.animate([{ opacity: 1 }, { opacity: 0 }], { ...D, delay: R ? 90 : 0, duration: R ? 170 : 200 });
      ye.finished.catch(() => {
      }).then(() => {
        m(), ye.cancel();
      });
    }
    oe.onclick = q, J("#lv").onclick = () => F(-1), J("#lx").onclick = () => F(1), J("#bigx").onclick = y, O.oninput = () => {
      xe = true;
      let m = Ce();
      m?.duration && (m.currentTime = O.value / 1e3 * m.duration);
    }, O.onchange = () => xe = false, e.addEventListener("cancel", (m) => {
      m.preventDefault(), y();
    }), e.addEventListener("close", s), e.addEventListener("keydown", (m) => {
      if (m.target === O) {
        let R = m.key === "ArrowRight" ? 1 : m.key === "ArrowLeft" ? -1 : 0, D = Ce();
        R && D?.duration && (m.preventDefault(), D.currentTime = Math.min(D.duration, Math.max(0, D.currentTime + R)));
        return;
      }
      m.key === "ArrowRight" ? F(1) : m.key === "ArrowLeft" ? F(-1) : m.key === " " && m.target === e && (m.preventDefault(), q());
    });
    let M = null, S = false;
    return ke.addEventListener("pointerdown", (m) => {
      M = [m.clientX, m.clientY], S = false;
    }), ke.addEventListener("pointerup", (m) => {
      if (!M) return;
      let R = m.clientX - M[0], D = m.clientY - M[1];
      M = null, Math.abs(R) > 50 && Math.abs(R) > Math.abs(D) * 1.3 ? (S = true, F(R < 0 ? 1 : -1)) : m.pointerType === "touch" && D > 70 && (S = true, y());
    }), ke.addEventListener("click", (m) => {
      S ? (m.stopPropagation(), S = false) : m.target === ke && y();
    }, true), Object.assign((m, R) => {
      if (le = m, e.showModal(), e.focus({ preventScroll: true }), G(m.indexOf(R), 0), s(), !t) {
        let D = et(R, X);
        D && X.animate([{ transform: D }, { transform: "none" }], { duration: 320, easing: Le }), e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140 });
      }
    }, { close: y, tile: () => le[A] });
  }
  var Da = "zyt07-look", co = { fz: 0.4, io: 1.2, rf: 1.5, dp: 8, wr: 0.45, sd: 0 }, Na = (e) => `Boombox Frost ${e.fz.toFixed(2)} \xB7 IOR ${e.io.toFixed(2)} \xB7 Refraction ${e.rf.toFixed(2)} \xB7 Dispersion ${e.dp.toFixed(1)} \xB7 Wear ${e.wr.toFixed(2)} \xB7 Set ${e.sd} \xB7 ${e.mood === "dark" ? "Lights off" : "Lights on"}`, ss = () => {
    try {
      let e = JSON.parse(localStorage.getItem(Da));
      return e && ["fz", "io", "rf", "wr", "sd"].every((t) => Number.isFinite(e[t])) ? { dp: 0, ...e } : null;
    } catch {
      return null;
    }
  }, rs = (e) => {
    try {
      localStorage.setItem(Da, JSON.stringify(e));
    } catch {
    }
  }, ls = () => {
    try {
      localStorage.removeItem(Da);
    } catch {
    }
  }, cs = () => 1 + Math.floor(Math.random() * 999), fs = (e, t) => {
    let o;
    e.onclick = async () => {
      let n = false;
      try {
        await navigator.clipboard.writeText(t.value), n = true;
      } catch {
        t.focus(), t.select();
        try {
          n = document.execCommand("copy");
        } catch {
        }
      }
      e.textContent = n ? "Copied" : "Selected, press \u2318C or Ctrl+C", clearTimeout(o), o = setTimeout(() => e.textContent = "Copy", 2500);
    };
  };

  const tracks={"motion":{"file":"tape-01.mp3","title":"午后木纹","style":"Disco Funk"},"product":{"file":"tape-02.mp3","title":"蓝色刻度","style":"UK Garage"},"cg":{"file":"tape-03.mp3","title":"即兴回答","style":"Electro Pop"},"writing":{"file":"tape-04.mp3","title":"页边笔记","style":"Jazz Hip-Hop"},"code":{"file":"tape-05.mp3","title":"渲染队列","style":"Electro House"},"brand":{"file":"tape-06.mp3","title":"暗涌","style":"Cinematic Breaks"}};
  const labels={"Make your own tape":"制作自己的磁带","Name":"名字","You":"你的名字","Make a picture":"生成图片","Save picture":"保存图片","Colour":"颜色","Your tape":"我的磁带","Red":"红色","Blue":"蓝色","Pink":"粉色","Black":"黑色","Cream":"米色","Yellow":"黄色","Work":"作品","Tapes":"磁带目录","Material":"材质调节","Open the sheet":"展开面板","Close the sheet":"收起面板","Previous tape":"上一卷","Next tape":"下一卷","See the speaker":"查看扬声器","Back to the tapes":"返回目录","Play":"播放","Pause":"暂停","Sound off":"声音已关","Sound on":"声音已开","Lights off":"切换为浅色","Lights on":"切换为深色","Copy link":"复制链接","Link copied":"链接已复制","Not copied":"复制失败","Close":"关闭","Prev":"上一件","Next":"下一件","Position":"播放位置","Enlarged":"放大查看","Parts of the boombox":"录音机部件","Next part":"下一个部件","Previous part":"上一个部件","Put it back together":"装回录音机","Shuffle wear":"随机磨损","Loading the tapes":"正在装入磁带","Frost":"磨砂","Clear":"透明","Foggy":"雾面","IOR":"折射率","Air":"空气","Diamond":"钻石","Refraction":"折射","Straight":"平直","Bent":"弯曲","Dispersion":"色散","No fringes":"无色边","Heavy fringes":"强色边","Wear":"磨损","New":"全新","Worn":"做旧","Midnight":"午夜","Lights off late at night":"深夜关灯","Phones skip refraction to stay smooth. See IOR, Refraction and Dispersion on a computer.":"电脑端可调节折射率、折射与色散。","All settings":"全部设置","Copy":"复制","Shuffle":"随机","Reset":"重置"};
  const us=Intl.DateTimeFormat().resolvedOptions().timeZone, ds="本地时间",
  Lo={tracks:Object.values(tracks)}, ps=[["电话","166 1995 0882","tel:+8616619950882"]],
  $n=[["分镜","《餐桌清零法则》拆成了 33 个镜头。"],["选题","五个家居账号，25 条改拍选题。"],["工具","我给自己写了六款 AI 创作工具。"]],
  Ao={"tapes":[{"id":"motion","t":"吴先生的家居艺术","en":"Mr. Wu’s Home","short":"吴先生","date":"2025.07 — 2026.07","field":"设计师自宅实拍","role":"选题策划、脚本、跟拍和直播场控","result":"14 条作品，累计播放 180 万+","n":1,"y":"2026","v":"motion-reset"},{"id":"product","t":"陆羊说家居","en":"Home with Lu Yang","short":"陆羊","date":"2025.07 — 2026.07","field":"家具评测与探厂","role":"栏目策划、脚本、拍摄剪辑和数据复盘","result":"61 条作品，累计播放 120 万+","n":2,"y":"2026","v":"product-p25"},{"id":"cg","t":"职场教练 Echo","en":"Career Coach Echo","short":"Echo","date":"2024.06 — 2025.06","field":"模拟面试与逐字跟练","role":"选题策划、口播脚本和拍摄剪辑","result":"半年净增粉丝 8 万+","n":3,"y":"2025","v":"cg-echo01"},{"id":"writing","t":"创作手记","en":"Field Notes","short":"手记","date":"2026","field":"家居内容策划","role":"选题研究、分镜设计、素材整理","result":"","n":4,"y":"2026","v":"writing-topics"},{"id":"code","t":"AI 创作工具","en":"AI Tools","short":"AI 工具","date":"2026","field":"独立开发","role":"产品设计、开发、演示短片","result":"","n":5,"y":"2026","v":"code-frame"},{"id":"brand","t":"影像实验室","en":"Film Lab","short":"影像实验","date":"2026","field":"AI 影像与三维建模","role":"短片编导、AI 视频生成、声音克隆、数字人制作、三维建模与交互","result":"","n":6,"y":"2026","v":"brand-window"}],"pieces":[{"id":"motion-reset","k":"motion","t":"餐桌清零法则","by":"抖音原片","y":"2026","image":"reset.jpg","video":"reset.mp4","portrait":true,"film":1,"side":"a"},{"id":"motion-p26","k":"motion","t":"一口气了解 9 种面料","by":"小红书截图","y":"","image":"p26.jpg","portrait":true,"film":0,"side":"a"},{"id":"motion-bloom","k":"motion","t":"瓶花手记","by":"剪辑练习","y":"","image":"bloom.jpg","video":"bloom.mp4","portrait":true,"film":1,"side":"a"},{"id":"motion-review0","k":"motion","t":"餐桌清零法则","by":"图文","y":"","image":"review0.jpg","portrait":false,"film":0,"side":"b"},{"id":"motion-review2","k":"motion","t":"一口气了解 9 种面料","by":"图文","y":"","image":"review2.jpg","portrait":false,"film":0,"side":"b"},{"id":"motion-board3","k":"motion","t":"直播记录","by":"图文","y":"","image":"board3.png","portrait":false,"film":0,"side":"b"},{"id":"product-p25","k":"product","t":"沙发从夯到拉","by":"抖音发布截图","y":"2026","image":"p25.jpg","portrait":true,"film":0,"side":"a"},{"id":"product-p24","k":"product","t":"十大弧形沙发排行榜","by":"抖音截图","y":"2026","image":"p24.jpg","portrait":true,"film":0,"side":"a"},{"id":"product-review1","k":"product","t":"好看的沙发，坐着硬，还能排第一吗？","by":"图文","y":"","image":"review1.jpg","portrait":false,"film":0,"side":"b"},{"id":"product-review3","k":"product","t":"八条作品的收藏对比","by":"图文","y":"","image":"review3.jpg","portrait":false,"film":0,"side":"b"},{"id":"product-pitch","k":"product","t":"选题库里的第一镜","by":"图文","y":"","image":"pitch.jpg","portrait":false,"film":0,"side":"b"},{"id":"cg-echo01","k":"cg","t":"高难度面试技巧","by":"抖音原片","y":"2025","image":"echo01.jpg","video":"echo01.mp4","portrait":true,"film":1,"side":"a"},{"id":"cg-echo05","k":"cg","t":"校招自我介绍","by":"抖音原片","y":"2025","image":"echo05.jpg","video":"echo05.mp4","portrait":true,"film":1,"side":"a"},{"id":"cg-echo03","k":"cg","t":"还有其他 Offer 吗？","by":"抖音原片","y":"2025","image":"echo03.jpg","video":"echo03.mp4","portrait":true,"film":1,"side":"a"},{"id":"cg-echo06","k":"cg","t":"示范回答","by":"抖音原片","y":"2024","image":"echo06.jpg","video":"echo06.mp4","portrait":true,"film":1,"side":"b"},{"id":"cg-echo07","k":"cg","t":"拆解意图","by":"抖音原片","y":"2025","image":"echo07.jpg","video":"echo07.mp4","portrait":true,"film":1,"side":"b"},{"id":"cg-practice","k":"cg","t":"现场跟练","by":"抖音原片","y":"","image":"echo03.jpg","video":"echo03.mp4","portrait":true,"film":1,"side":"b"},{"id":"cg-echo-calendar","k":"cg","t":"春招发布日历","by":"图文","y":"","image":"echo-calendar.png","portrait":false,"film":0,"side":"b"},{"id":"cg-echo-growth","k":"cg","t":"半年涨粉记录","by":"图文","y":"","image":"echo-growth.png","portrait":false,"film":0,"side":"b"},{"id":"cg-echo-path","k":"cg","t":"教练咨询路径","by":"图文","y":"","image":"echo-path.png","portrait":false,"film":0,"side":"b"},{"id":"writing-topics","k":"writing","t":"家居选题库","by":"选题手记","y":"2026","image":"topics.jpg","portrait":false,"film":0,"side":"a"},{"id":"writing-questions","k":"writing","t":"个人 IP 的第一组问题","by":"手记节选","y":"2026","image":"questions.jpg","portrait":false,"film":0,"side":"a"},{"id":"writing-hands","k":"writing","t":"手部特写","by":"图文","y":"","image":"hands.png","portrait":false,"film":0,"side":"b"},{"id":"writing-scenes","k":"writing","t":"无字分镜","by":"图文","y":"","image":"scenes.jpg","portrait":false,"film":0,"side":"b"},{"id":"writing-cuts","k":"writing","t":"剪辑参考","by":"图文","y":"","image":"cuts.jpg","portrait":false,"film":0,"side":"b"},{"id":"writing-shots","k":"writing","t":"设计参考","by":"图文","y":"","image":"shots.jpg","portrait":false,"film":0,"side":"b"},{"id":"writing-archive","k":"writing","t":"资料索引","by":"图文","y":"","image":"archive.jpg","portrait":false,"film":0,"side":"b"},{"id":"code-frame","k":"code","t":"帧间 Frameflow","by":"产品宣传片","y":"2026","image":"frame.jpg","video":"frame.mp4","portrait":false,"film":1,"side":"a"},{"id":"code-ruju","k":"code","t":"入局","by":"产品宣传片","y":"2026","image":"ruju.jpg","video":"ruju.mp4","portrait":false,"film":1,"side":"a"},{"id":"code-radar","k":"code","t":"灵感雷达","by":"产品宣传片","y":"2026","image":"radar.jpg","video":"radar.mp4","portrait":false,"film":1,"side":"a"},{"id":"code-white","k":"code","t":"点线白板","by":"产品宣传片","y":"2026","image":"white.jpg","video":"white.mp4","portrait":false,"film":1,"side":"a"},{"id":"code-data","k":"code","t":"AI 数据分析师","by":"产品宣传片","y":"2026","image":"data.jpg","video":"data.mp4","portrait":false,"film":1,"side":"a"},{"id":"code-press","k":"code","t":"公众号排版","by":"产品宣传片","y":"2026","image":"press.jpg","video":"press.mp4","portrait":false,"film":1,"side":"a"},{"id":"code-frameboard","k":"code","t":"帧间的分镜与发布页","by":"界面截图","y":"","image":"frameboard.webp","portrait":false,"film":0,"side":"b"},{"id":"code-plan","k":"code","t":"开拍前，列一份计划","by":"图文","y":"","image":"plan.webp","portrait":false,"film":0,"side":"b"},{"id":"code-whiteboard","k":"code","t":"拍摄时，调整镜头顺序","by":"图文","y":"","image":"whiteboard.webp","portrait":false,"film":0,"side":"b"},{"id":"code-publisher","k":"code","t":"发布前，检查手机排版","by":"图文","y":"","image":"publisher.webp","portrait":false,"film":0,"side":"b"},{"id":"code-insight","k":"code","t":"发布后，对照数据","by":"图文","y":"","image":"insight.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-window","k":"brand","t":"窗前","by":"空间建模 · 交互漫游","y":"2026","image":"window.jpg","video":"window.mp4","portrait":false,"film":1,"side":"a"},{"id":"brand-silence","k":"brand","t":"世界静音","by":"产品建模 · 概念短片","y":"2026","image":"camera-hero.webp","video":"silence.mp4","portrait":false,"film":1,"side":"a"},{"id":"brand-room-plan","k":"brand","t":"全屋轴测","by":"建模细节","y":"","image":"room-plan.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-room-layers","k":"brand","t":"分层结构","by":"建模细节","y":"","image":"room-layers.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-room-table","k":"brand","t":"画案拆解","by":"建模细节","y":"","image":"room-table.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-room-cane","k":"brand","t":"藤编与纱帘","by":"建模细节","y":"","image":"room-cane.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-room-wood","k":"brand","t":"旧木茶案","by":"建模细节","y":"","image":"room-wood.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-room-seat","k":"brand","t":"坐垫褶皱","by":"建模细节","y":"","image":"room-seat.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-camera-controls","k":"brand","t":"机顶拨盘","by":"建模细节","y":"","image":"camera-controls.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-camera-optics","k":"brand","t":"镜片镀膜","by":"建模细节","y":"","image":"camera-optics.webp","portrait":false,"film":0,"side":"b"},{"id":"brand-detail","k":"brand","t":"机身与镜组","by":"拆解特写","y":"","image":"detail.jpg","video":"detail.mp4","portrait":false,"film":1,"side":"b"},{"id":"brand-wave","k":"brand","t":"01　海浪","by":"原片截帧","y":"","image":"wave.jpg","portrait":false,"film":0,"side":"b"},{"id":"brand-glass","k":"brand","t":"02　镜中世界","by":"原片截帧","y":"","image":"glass.jpg","portrait":false,"film":0,"side":"b"},{"id":"brand-body","k":"brand","t":"03　展开","by":"原片截帧","y":"","image":"body.jpg","portrait":false,"film":0,"side":"b"},{"id":"brand-final","k":"brand","t":"04　归位","by":"原片截帧","y":"","image":"final.jpg","portrait":false,"film":0,"side":"b"}]},_o=Ao.pieces
  var I = matchMedia("(prefers-reduced-motion:reduce)").matches, j = (e, t = 0, o = 1) => Math.min(o, Math.max(t, e)), Oe = (e, t, o) => e + (t - e) * o, Jo = (e, t, o) => (o = j((o - e) / (t - e)), o * o * (3 - 2 * o));
// Each cassette keeps one track on both sides. Use the audio clock to loop the
// decoded score without a timer or a second player at the seam.
function ms(){
 const fallback=new Audio()
 fallback.loop=true
 const cache=new Map()
 let key='',requested=false,muted=false,sleeping=false,duck=false
 let volume=.7,tone=1,ctx,filter,meter,bins,master,source=null
 let pos=0,started=0,fileMode=false,revision=0
 let solo=null
 const modals=()=>!!solo||document.getElementById('big').open||document.getElementById('cutbook').open||document.getElementById('lab-tour').open
 const allowed=()=>key&&requested&&!sleeping&&!muted&&!modals()
 const cursor=()=>source&&ctx?(pos+Math.max(0,ctx.currentTime-started))%source.node.buffer.duration:pos
 function warm(){
   if(ctx||!window.AudioContext)return
   try{
     ctx=new AudioContext({latencyHint:'interactive'})
     filter=ctx.createBiquadFilter()
     filter.type='lowpass'
     filter.frequency.value=500*2**(tone*5)
     master=ctx.createGain();master.gain.value=volume*.53
     meter=ctx.createAnalyser();meter.fftSize=256
     bins=new Uint8Array(meter.frequencyBinCount)
     filter.connect(meter).connect(master).connect(ctx.destination)
   }catch{ctx=null;fileMode=true}
 }
 function prepare(k){
   if(!tracks[k])return
   const url=asset(tracks[k].file)
   if(!ctx)return
   if(cache.has(k))return cache.get(k)
   // Keep only the most recent two decoded loops. The small MP3s stay embedded.
   if(cache.size>=2)cache.delete(cache.keys().next().value)
   const ready=fetch(url).then(r=>r.arrayBuffer()).then(data=>ctx.decodeAudioData(data)).catch(()=>null)
   cache.set(k,ready)
   return ready
 }
 function fadeOut(seconds){
   if(!source)return
   const {node,gain}=source,t=ctx.currentTime
   pos=cursor()
   source=null
   gain.gain.cancelScheduledValues(t)
   gain.gain.setValueAtTime(gain.gain.value,t)
   gain.gain.linearRampToValueAtTime(0,t+seconds)
   node.onended=()=>{node.disconnect();gain.disconnect()}
   node.stop(t+seconds+.01)
 }
 function mediaPlay(){
   fileMode=true
   if(fallback.dataset.key!==key){
     fallback.dataset.key=key
     fallback.src=asset(tracks[key].file)
   }
   fallback.volume=volume*(duck?.12:.53)
   if(allowed()&&fallback.paused)fallback.play().catch(()=>{})
 }
 function sync(){
   const seq=++revision
   const clip=document.querySelector('#big .fr:last-child video')
   if(solo){solo.muted=muted;solo.volume=volume}
   if(clip){clip.muted=muted;clip.volume=volume}
   if(ctx){
     filter.frequency.setTargetAtTime(500*2**(tone*5),ctx.currentTime,.04)
     master.gain.setTargetAtTime(volume*(duck?.12:.53),ctx.currentTime,.023)
   }
   if(!allowed()){
     fallback.pause()
     fadeOut(.024)
     return
   }
   if(source)return
   if(!ctx||fileMode){mediaPlay();return}
   const pending=prepare(key)
   if(!pending){mediaPlay();return}
   pending.then(buffer=>{
     if(seq!==revision||!allowed()||source)return
     if(!buffer){mediaPlay();return}
     const node=ctx.createBufferSource(),gain=ctx.createGain()
     node.buffer=buffer
     node.loop=true
     node.loopStart=0
     node.loopEnd=buffer.duration
     node.connect(gain).connect(filter)
     started=ctx.currentTime
     gain.gain.setValueAtTime(0,started)
     gain.gain.linearRampToValueAtTime(1,started+(pos?.045:.085))
     node.start(started,pos%buffer.duration)
     source={node,gain}
   })
 }
 function unlock(){
   warm()
   if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{})
   sync()
 }
 for(const event of ['pointerdown','keydown','touchend'])document.addEventListener(event,unlock,{passive:true})
 document.getElementById('big').addEventListener('close',sync)
 function stop(){
   ++revision
   requested=false
   fadeOut(.12)
   fallback.pause()
   if(fileMode&&fallback.readyState)fallback.currentTime=0
   pos=0
   key=''
 }
 return {
   solo(track){solo=track;sync()},
   warm(){},prepare,
   play(k){
     if(!tracks[k])return
     if(k!==key){stop();key=k}
     warm()
     requested=true
     sync()
   },
   stop,pause(){requested=false;sync()},
   duck(v){duck=!!v;sync()},
   sleep(v){sleeping=v;sync();if(v)document.querySelector('#big video')?.pause()},
   get on(){return requested&&key},
   get vol(){return volume},set vol(v){volume=v;sync()},
   get mute(){return muted},set mute(v){muted=v;sync()},
   get tone(){return tone},set tone(v){tone=v;sync()},
   status(){
     return {key,title:tracks[key]?.title,paused:fileMode?fallback.paused:!source||ctx?.state!=='running',fileMode,muted,
       time:fileMode?fallback.currentTime:cursor(),duration:fileMode?fallback.duration:source?.node.buffer.duration,
       level:this.level()}
   },
   level(){
     if(solo)return solo.muted?0:solo._peak||0
     if(!meter||!source)return 0
     meter.getByteFrequencyData(bins)
     return Math.min(1,bins.slice(0,7).reduce((s,v)=>s+v,0)/1428)
   },
   click(amount=.25,hz=1500){
     if(muted||!navigator.userActivation?.hasBeenActive)return
     warm();if(!ctx)return
     ctx.resume().catch(()=>{})
     const noise=ctx.createBufferSource(),band=ctx.createBiquadFilter(),gain=ctx.createGain()
     noise.buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.045),ctx.sampleRate)
     const a=noise.buffer.getChannelData(0)
     for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.exp(-i/a.length*6)
     band.type='bandpass';band.frequency.value=hz;gain.gain.value=amount*volume
     noise.connect(band).connect(gain).connect(ctx.destination);noise.start()
   }
 }
}

  var Vn = [["speaker","Speaker","扬声器显示本地时间，播放时跟随声音变化。"],["timeline","Years","拖动刻度，按年份浏览作品。"],["deck","Tape deck","打开卡座，看看磁带怎样落到转轴上。"],["dial","Tone","转动旋钮，调节背景音乐的音色。"],["keys","Keys","播放、换带、退带，都可以用机身按键操作。"],["sink","Heatsink","散热片藏在按键下方，旁边是电源接口。"],["top","Power","顶端的滚轮控制音量，橙色开关可以静音。"],["rack","Tape rack","六卷磁带，三组账号、创作手记、AI 工具和影像实验。"]], cl = { speaker: { screws: -1.6, back: -1.2, amp: -1.05, xover: -1, loom: -0.75, driver: -0.45, led: 0.45, gasket: 0.2, dscrews: -0.9, tweet: 0.5, plate: 1.15 }, timeline: { screws: -1.2, back: -0.85, cells: -0.4, front: 0.1, bar: 0.75 }, deck: { screws: -1.7, back: -1.25, board: -0.75, mech: -0.35, front: 0.1, frame: 0.6, plate: 0.95, window: 1.65 }, dial: { screws: -1.2, back: -0.85, enc: -0.45, shaft: 0.1, front: 0, nut: 0.4, knob: 0.8 }, keys: { screws: -1.2, back: -0.85, sw: -0.3, front: 0, caps: 0.7 }, sink: { jack: 0.35, cable: 0.35 }, top: { roll: [0, 0.3, 0.1], power: [0, 0.36, 0], patch: [0, -0.1, 0.3] }, rack: { base: 0, lock: [0, -0.16, 0.3], frame: [0, 0.12, 0], charm: [-0.3, 0.12, 0.2], handle: [0, 0.5, 0] } }, gs = { wide: { speaker: [1.15, 0.45, 0], timeline: [0.12, 1.35, 0.2], deck: [-1.15, 0.12, 0.1], dial: [0.12, 0.78, 0.5], keys: [0.12, 0.2, 0.9], sink: [0.1, -0.12, 1.5], top: [1.25, 1.4, 0], rack: [-1.15, 1.12, 0] }, tall: { speaker: [0.1, 0.95, -0.3], timeline: [0.15, 4.55, 0.2], deck: [-0.25, 0.25, 0.1], dial: [0.1, 3, 0.3], keys: [0, 1.5, 0.9], sink: [0.4, -0.25, 1.7], top: [0.1, 4.3, 0], rack: [-0.3, 3.6, 0] } }, fl = ["rack", "top", "timeline", "speaker", "dial", "deck", "keys", "sink"], Yn = (e) => e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
  function ys(e, t, o) {
    let n = gs[o.tall ? "tall" : "wide"];
    for (let s of e) {
      let l = s.userData, r = fl.indexOf(l.id), w = Yn(j((t - r * 0.035) / 0.62)), E = Yn(j((t - 0.24 - r * 0.03) / 0.5)), [N, J, ke] = n[l.id], z = (o.near[l.id] || 0) * E;
      s.position.set(l.x + N * w, l.y + J * w, l.z + ke * w + z * 0.55), l.parts.forEach((oe) => {
        let O = cl[l.id][oe.userData.key] || 0, he = typeof O == "number" ? [0, 0, O] : O, Ee = oe.userData.p0 ??= oe.position.clone();
        oe.position.set(Ee.x + he[0] * E, Ee.y + he[1] * E + (oe.userData.key === "handle" ? o.lift * 0.22 * (1 - w) : 0), Ee.z + he[2] * E * (1 + z * 0.25) * (o.tall ? 0.72 : 1));
      });
    }
    return Yn(j((t - 0.03) / 0.62));
  }
  var ws = (e, t, o) => {
    let n = Yn(j((t - 0.06 - e * 0.03) / 0.6)), [s, l, r] = gs[o ? "tall" : "wide"].rack;
    return [s * n, (l + (2.5 - e) * -0.06) * n, (r + 1.35 + (e % 2 ? 0.12 : -0.08)) * n];
  }, Ha = (e, t, o, n) => e ? { x: 0.02, y: 3.75, z: 0.1, a: 0.56, e: 0.17, o: 0, f: -0.75, w: 7.7, h: 9.6 } : n ? { x: -1.2, y: 2.5, z: 1, a: 0.6, e: 0.17, o: 0, w: 16.6, h: 8 } : { x: 0.12, y: 2.72, z: 0.1, a: 0.6, e: 0.17, o: 0, w: 14.4, h: 8 }, bs = { speaker: [1.05, 1.15, 0.1], timeline: [0, 0.45, 0.1], deck: [-0.95, -0.3, 0.1], dial: [0.1, 0, 0.9], keys: [0.1, 0.05, 0.8], sink: [0, 0, 0.1], top: [0.5, 0.05, 0], rack: [-0.8, 0.55, 0.05] };
  var Ga = Math.PI, dl = 47.6 * Ga / 180, vs = (e, t) => {
    let o = -0.4093 * Math.cos(2 * Ga * (e + 10) / 365), n = Math.acos(j(-Math.tan(dl) * Math.tan(o), -1, 1)) * 12 / Ga, s = 12.15 + t;
    return [s - n, s + n];
  };
  function xs(e, [t, o]) {
    let n = (r, w) => Math.exp(-(((e - r) / w) ** 2)), s = n(t + 0.35, 1.15), l = n(o - 0.35, 1.15);
    return { low: Math.max(s, l), side: l > s ? l : -s, lamp: j((e - o) / 1) + j((t - e) / 1) };
  }
  var Ms = false, Ts = (e) => e >= 23 || e < 6, ks = (e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16)), pl = (e) => "#" + e.map((t) => Math.round(t).toString(16).padStart(2, 0)).join(""), Un = (e, t, o) => pl(ks(e).map((n, s) => Oe(n, ks(t)[s], o))), Ss = ({ low: e, side: t, lamp: o }) => ({ color: Un(Un("#fffaf3", "#ffe9d2", j(o) * 0.7), t < 0 ? "#ffcf9e" : "#ffab6b", e * 0.95), pos: [Oe(-5, t < 0 ? -8.5 : 3.4, e), Oe(12.5, 7.2, e), Oe(9, t < 0 ? 7.5 : 10, e)] }), ja = ({ low: e, side: t, lamp: o }) => Un(Un("#dfe1e2", "#e3e0da", j(o) * 0.8), t < 0 ? "#eadfd3" : "#ecd6c3", e * 0.85);
  var se = (e, t, o) => {
    let n = document.createElement(e);
    return t && (n.className = t), o !== void 0 && (n.textContent = o), n;
  }, c = (e) => document.getElementById(e), re = document.documentElement, Je = Math.PI, Xn = " \xB7 ", hl = document.title, Fe = Ao.tapes.map((e) => e.id), Mn = Object.fromEntries(Ao.tapes.map((e) => [e.id, e.t])), to = Object.fromEntries([...Ao.tapes, ...Ao.pieces].map((e) => [e.id, e])), _a = (e) => +(to[e].y.match(/\d{4}/g)?.at(-1)||0), yi = (e) => String(to[e].n).padStart(2, 0), b = false, zt = false, ce = innerHeight, Bs = () => {
    b = SMALL.matches, ce = innerHeight, zt = b || ce <= 600, re.classList.toggle("sm", b), re.classList.toggle("one", zt);
  };
  addEventListener("resize", Bs);
  Bs();
  var $s = (e) => e, ta = 0, Ja = () => false, Be = re.dataset.mood, T = null, Vt = null, Xe = null, oa = [], nn = [], It = {}, Io = () => null, gn = null, wi = () => 0, an = () => false, la, Ls = () => {
  }, sn = () => {
  }, W = ms(), Ue = { x: 0, y: 0, tx: 0, ty: 0 }, Tn = "", C = "idle", ae = null, _ = null, Ae = false, Se = I ? 99 : 0, ve = null, tt = 0, Kn = 0, nt = 0, Ne = false, Bt = 0, ie = 0, Qa = 1, Ys = 0, ee = { left: 0, top: 0, width: 1, height: 1 }, lt = ee, Vs = 2.2, Do = 3.75, xt = 4.45, ct = (e) => T?.face.set(e), ml = {}, Za = (e) => asset(to[e].image), Us = /* @__PURE__ */ new Set(), gl = (e) => {
    let t = Za(e);
    return ml[t] ??= (() => {
      let o = new Image();
      return o.src = t, o.decode().catch(() => {
      }).then(() => (Us.add(t), o));
    })();
  }, bi = () => {
    document.title = (C === "work" ? Mn[pe.tape] + Xn : C === "about" ? "个人简历" + Xn : C === "apart" ? "Taken apart" + Xn : C === "make" ? "Your tape" + Xn : "") + hl;
  }, Ut = (e) => {
    C = e, re.dataset.view = e, bi(), c("about").inert = e !== "about", c("home").inert = e === "work" || e === "apart" || e === "make", c("make").inert = e !== "make", c("apart").inert = e !== "apart", c("nav").inert = e === "apart" || e === "make", c("tool").inert = e !== "work", No(0), U.inert = e !== "work", c("babout").setAttribute("aria-pressed", e === "about");
  }, eo = (e) => {
    let t = oa.find((o) => o.h === e);
    t && (t.dn = 0.15);
  };
  function Xs(e, t) {
    ae === e && _ === e || (Xe = t || I ? null : { k: e, t: -1 }, W.stop(), Ae = false, t || (Ne = false), St(), W.prepare(e), ki("play", Ne ? "Play" : "Pause"), _ = e, ct("07"), eo("eject"), W.click(0.3, 900), Se = Math.max(Se, 9));
  }
  function Ba() {
    Xe = null, W.stop(), Ae = false, _ = null, ct(Fi()), eo("eject"), W.click(0.3, 900), kn(""), Ut("idle");
  }
  function No(e) {
    let t = c("toc");
    if (!(!t || !!e == !t.inert) && (t.inert = !e, e && Ks(), c("tool").classList.toggle("open", !!e), c("tch").setAttribute("aria-expanded", !!e), e)) {
      let o = t.firstElementChild, n = o.querySelector("[aria-current=true]");
      o.scrollTop = n ? n.offsetTop + n.offsetHeight / 2 - o.clientHeight / 2 : 0;
    }
  }
  var Ks = () => c("toc").style.setProperty("--h", c("toc").firstElementChild.offsetHeight + "px");
  addEventListener("resize", () => c("toc").inert || Ks());
  var ln = 0, yn = 0, Pt = 0, As = 0, U = c("work"), de = () => C === "work", ei = [...U.querySelectorAll("video")], St = () => {
    const k=de()&&Wt(), section=k&&gt(k)
    const chosen=k==='code'&&!yo ? promos.current() : null
    const blocked=!k||Ne||document.hidden||c('big').open||c('cutbook').open||c('lab-tour').open
    labSession?.check(k,blocked)
    const run=blocked?null:k==="brand"?labSession?.preview():chosen||(!I&&ei.find(v=>v._in&&section.contains(v)&&!v.closest('[hidden]')))
    for(const video of ei){
      if(video!==run){if(!video.paused)video.pause();continue}
      video.muted=true
      if(!video.getAttribute('src'))video.src=asset(video.dataset.src)
      if(video.paused)video.play().catch(()=>{})
    }

  }, _n = "", pa = (e, t) => {
    if (e === _n) return;
    _n = e;
    let o = Fe.indexOf(e), n = (s, l) => {
      let r = s < 0 || s >= Fe.length ? [] : [...gt(Fe[s]).querySelectorAll("img[data-src]")];
      return Promise.all(r.map((w) => (w.getAttribute("src") || (w.fetchPriority = l ? "high" : "low", l && (w.loading = "eager"), w.src = asset(w.dataset.src)), w.complete ? 0 : new Promise((E) => {
        for (let N of ["load", "error"]) w.addEventListener(N, E, { once: true });
      }))));
    };
    n(o, 1).then(() => {
      _n === e && (n(o + 1), n(o - 1), setTimeout(() => {
        if (_n === e) for (let s of Fe.keys()) n(s);
      }, 700));
    });
  }, Sn = (e) => {
    let t = () => e.classList.remove("wait");
    return e.getAttribute("src") && e.complete ? t() : (e.classList.add("wait"), e.onload = e.onerror = t), e;
  }, yl = { "Sound on": "sound", "Sound off": "mute", "Lights on": "light", "Lights off": "dark", Pause: "pause", Play: "play", "See the speaker": "spk", "Back to the tapes": "tape", "Copy link": "link", "Link copied": "done", "Not copied": "link" }, Ln = (e, t) => {
    e.setAttribute("aria-label",labels[t]||t), e.querySelector("use").setAttribute("href", "#i-" + yl[t]);
  }, ho = c("tool"), ki = (e, t) => Ln(ho.querySelector(`[data-act=${e}]`), t), _s = c("tool").querySelector(".pg"), wl = () => Lt && (b || !Object.values(It).some((e) => e.u > 0 && e.u < 1)), ti = (e) => {
    let t = Fe.length, o = Fe.indexOf(pe.tape || _);
    return { tape: Fe[o < 0 ? e > 0 ? 0 : t - 1 : (o + e + t) % t] };
  }, gt = (e) => c("s-" + e), yo=false, Zs=(e,t)=>e.deltaMode===1||Math.abs(e.wheelDelta)>=120&&e.wheelDelta%120===0&&Math.abs(Math.abs(e.wheelDelta)-3*Math.abs(t))>1;
  var tr = (e, t, o = 0) => {
    let n = 0, s = () => {
      n || (n = 1, t());
    };
    if (e.requestVideoFrameCallback) {
      let l = (r, w) => w.mediaTime >= o - 0.3 ? s() : e.requestVideoFrameCallback(l);
      e.requestVideoFrameCallback(l);
    }
    e.addEventListener("timeupdate", function l() {
      if (n) return e.removeEventListener("timeupdate", l);
      e.readyState > 2 && !e.seeking && e.currentTime > o + (e.requestVideoFrameCallback ? 0.8 : 0.15) && s();
    });
  }, qs = new IntersectionObserver((e) => {
    for (let t of e) t.isIntersecting && de() && t.target.classList.add("rise");
  }, { root: U, threshold: 0.08 }), or = 0, wn = 0, Lt = false, ca = 160, Mi = false, Ti = () => {
    if (Mi) {
      wn = setTimeout(Ti, 200);
      return;
    }
    
    Lt = false, ca = 160;
    let e = de() && Wt();
    e && mt && pa(e), St();
  }, Jt = () => {
    or = performance.now();
  }, nr = () => {
    let e = performance.now();
    !Lt && e - or > 180 || (Lt = true, clearTimeout(wn), wn = setTimeout(Ti, b ? Math.max(ca, 320) : ca));
  };
  U.addEventListener("touchstart", () => {
    Mi = true;
  }, { passive: true });
  for (let e of ["touchend", "touchcancel"]) addEventListener(e, (t) => {
    t.touches.length || (Mi = false);
  }, { passive: true });
  U.addEventListener("scroll", () => nr(), { passive: true });
  for (let e of ["wheel", "touchmove"]) U.addEventListener(e, Jt, { passive: true });
  var Fs = (e) => e.querySelector("header").offsetTop, Xt = "", Co = 0, mt = false, Go = 0, aa = 0, Si = () => {
    cancelAnimationFrame(Go), Go = 0;
  }, ar = (e, t, o = I ? 0 : 480) => {
    Si();
    let n = null, s = 0;
    e.style.overflowY = "hidden";
    let l = (r) => {
      n === null && (e.style.overflowY = "", n = e.scrollTop, s = r);
      let w = o ? Math.min(1, (r - s) / o) : 1;
      e.scrollTop = w < 1 ? n + (t - n) * (1 - (1 - w) ** 3) : t, Go = w < 1 ? requestAnimationFrame(l) : 0;
    };
    Go = requestAnimationFrame(l);
  };
  for (let e of ["touchstart", "wheel"]) U.addEventListener(e, () => {
    te && Si();
  }, { passive: true });
  // A fixed scroll range isolates the reader from the changing height of each preview.
  // Only the two adjacent rows trade height. The header and the deck never move.
  const promos=(()=>{
    const list=c('promos'),run=list.parentElement,cap=gt('code').querySelector('.tapehead')
    const items=[...list.children].map((el,index)=>{
      const video=el.querySelector('video'),open=el.querySelector('.reveal'),watch=el.querySelector('button.m')
      const progress=el.querySelector('.elapsed')
      video.muted=true
      const setProgress=()=>{
        if(!video.duration||!Number.isFinite(video.duration))return
        progress.style.transform='scaleX('+(video.currentTime/video.duration)+')'
      }
      video.addEventListener('timeupdate',setProgress)
      video.addEventListener('playing',()=>{el.classList.add('running');setProgress()})
      video.addEventListener('pause',()=>el.classList.remove('running'))
      video.addEventListener('waiting',()=>el.classList.remove('running'))
      open.onclick=()=>jump(index)
      el.addEventListener('click',event=>{
        if(event.target.closest('button'))return
        if(index===active)watch.click()
        else jump(index)
      })
      return {el,video,watch,open,progress}
    })
    const last=items.length-1
    const bound=(x,lo,hi)=>Math.max(lo,Math.min(x,hi))
    let active=0,position=0,goal=0,step=1,small=0,full=0,usable=0,width=0
    let engaged=false,raf=0,priorTime=0,finish=0,scrollAt=0,saved=0,settled=0

    let fingerDown=false,pendingSnap=null
    function cancelSnap(){
      clearTimeout(finish)
      pendingSnap=null
    }
    function scheduleSnap(){
      if(!fingerDown&&pendingSnap)finish=setTimeout(()=>{
        const run=pendingSnap
        pendingSnap=null
        run?.()
      },115)
    }
    U.addEventListener('touchstart',()=>{
      fingerDown=true
      clearTimeout(finish)
    },{passive:true})
    function releaseTouch(event){
      if(event.touches.length||!fingerDown)return
      fingerDown=false
      scheduleSnap()
    }
    for(const type of ['touchend','touchcancel'])U.addEventListener(type,releaseTouch,{passive:true})
    function layout(pos){
      const offset=bound(U.scrollTop,0,last*step)
      list.style.transform='translate3d(0,'+(offset-small*pos).toFixed(2)+'px,0)'
      const low=Math.floor(pos),fraction=pos-low
      for(let i=0;i<=last;i++){
        const growth=i===low?1-fraction:i===low+1?fraction:0
        const item=items[i]
        if(item.weight===growth)continue
        item.weight=growth
        item.el.classList.toggle('expanded',growth>=.5)
        if(!growth&&i!==active)item.video.classList.remove('on')
        item.el.style.setProperty('--grow',growth.toFixed(4))
        item.el.style.height=(small+(full-small)*growth).toFixed(2)+'px'
      }
    }
    function draw(time){
      raf=0
      if(!engaged)return
      const dt=priorTime?Math.min(75,Math.max(1,time-priorTime)):16
      priorTime=time
      const change=goal-position
      position=I||Math.abs(change)<.0015?goal:position+change*(1-Math.exp(-dt/77))
      layout(position)
      if(position!==goal)raf=requestAnimationFrame(draw)
      else priorTime=0
    }
    function move(to,immediate){
      goal=to
      if(immediate||I){
        cancelAnimationFrame(raf)
        raf=priorTime=0
        position=to
        layout(position)
      }else{
        layout(position)
        if(!raf&&position!==goal)raf=requestAnimationFrame(draw)
      }
    }
    function select(i,force=false){
      if(i===active&&!force)return
      if(active!==i){
        const old=items[active]
        old.video.pause()
        if(!old.weight)old.video.classList.remove('on')
        old.progress.style.transform='scaleX(0)'
      }
      active=i
      list.dataset.index=String(i+1)
      items.forEach(({el,watch,open,video},n)=>{
        const picked=n===i
        el.classList.toggle('selected',picked)
        if(picked)el.setAttribute('aria-current','true')
        else el.removeAttribute('aria-current')
        watch.tabIndex=picked?0:-1
        open.tabIndex=n>i&&n<=i+2?0:-1
        open.setAttribute('aria-expanded',String(picked))
        if(picked){
          if(!video.getAttribute('src'))video.src=asset(video.dataset.src)
          if(video.readyState>0)video.currentTime=0
        }
      })
      if(i<last&&!I){
        const next=items[i+1].video
        if(!next.getAttribute('src')){next.preload='metadata';next.src=asset(next.dataset.src)}
      }
      St()
    }
    function measure(reset=false){
      if(!engaged)return
      const w=run.clientWidth,space=U.clientHeight-cap.offsetHeight-(b?36:0)
      if(!w||space<1)return
      if(!reset&&width===w&&Math.abs(space-usable)<2)return
      width=w;usable=space
      const tight=w>560&&space<w*9/16+215,mini=w<480
      const title=tight?58:mini?88:96
      const pad=tight?12:mini?14:18
      const thumb=Math.round(bound(w*.245,mini?88:109,tight?132:169))
      small=Math.round(Math.max(mini?90:94,thumb*9/16+pad*2))
      const height=Math.max(Math.min(w*9/16,170),Math.min(w*9/16,space-title-pad-Math.min(tight?63:78,space*.14)))
      full=Math.round(height+title+pad)
      step=Math.round(bound(full*.83,220,493))
      list.classList.toggle('compact',tight)
      list.style.setProperty('--thumb',thumb+'px')
      list.style.setProperty('--image',height+'px')
      list.style.setProperty('--pad',pad+'px')
      list.style.setProperty('--small',small+'px')
      // Reserve room to land on the last film even on very tall screens.
      const foot=run.nextElementSibling.offsetHeight
      const bottom=parseFloat(getComputedStyle(U).paddingBottom)+parseFloat(getComputedStyle(gt('code')).paddingBottom)
      run.style.height=(last*step+Math.max(full,space-foot-bottom-2))+'px'
      for(const item of items)item.weight=-1
      if(!reset){
        cancelSnap()
        settled=active
        U.scrollTop=active*step
        scrollAt=U.scrollTop
      }
      move(active,true)
    }
    function jump(i,instant=false){
      if(!engaged)return
      i=bound(i,0,last)
      cancelSnap()
      if(b&&!te&&i)it(true)
      settled=i
      const n=i*step
      U.scrollTop=n
      scrollAt=U.scrollTop
      select(i)
      move(i,instant||Math.abs(position-i)>1.5)
      readerPosition()
    }
    function update(){
      if(!engaged||U.scrollTop===scrollAt)return
      const next=U.scrollTop
      scrollAt=next
      const raw=bound(next/step,0,last)
      const at=bound(Math.round(raw),0,last)
      const change=Math.abs(raw-active)
      if(change>.53||raw===last||raw===0)select(at)
      // Slight resistance near each stop. Releasing the wheel always opens one full frame.
      const pivot=bound((raw-Math.floor(raw)-.17)/.66,0,1)
      const pos=Math.floor(raw)+pivot*pivot*(3-2*pivot)
      move(I?active:pos,Math.abs(position-pos)>1.65)
      cancelSnap()
      pendingSnap=()=>{
        if(!engaged)return
        // A short deliberate swipe should finish the transition. Keep small
        // wheel increments cumulative until a new tool is actually selected.
        const travel=raw-settled
        const nextIndex=at===settled&&Math.abs(travel)>=.39?settled+Math.sign(travel):at
        select(nextIndex)
        if(nextIndex!==settled&&raw<last){
          U.scrollTop=nextIndex*step
          scrollAt=U.scrollTop
        }
        settled=nextIndex
        move(active,false)
      }
      scheduleSnap()
    }
    function enter(k,side,target,keep){
      cancelSnap()
      cancelAnimationFrame(raf);raf=priorTime=0
      if(engaged)saved=active
      engaged=k==='code'&&side==='a'
      if(k!=='code')saved=0
      if(!engaged){for(const item of items)item.video.pause();return}
      const i=target?items.findIndex(item=>item.el===target):keep?saved:0
      measure(true)
      select(Math.max(0,i),true)
      jump(active,true)
    }
    function current(){
      if(!engaged||!de()||yo||Wt()!=='code')return null
      return items[active].video
    }
    // On a folded phone sheet the first gesture lifts the sheet itself. Carry
    // a longer swipe over a film through to the next row, unless native scroll
    // already handled it. Short pulls and pulls on the grip only lift the sheet.
    let lift=null
    list.addEventListener('touchstart',e=>{
      const pt=e.touches[0]
      lift=engaged&&b&&!te&&e.touches.length===1
        ?{x:pt.clientX,y:pt.clientY,at:active,top:U.scrollTop}:null
    },{passive:true})
    list.addEventListener('touchcancel',()=>{lift=null},{passive:true})
    list.addEventListener('touchend',e=>{
      const start=lift,pt=e.changedTouches[0]
      lift=null
      if(!start||!pt||!engaged||!te||e.touches.length||active!==start.at||active===last)return
      const dy=start.y-pt.clientY
      if(dy>Math.max(120,step*.56,Math.abs(pt.clientX-start.x)*1.3)&&Math.abs(U.scrollTop-start.top)<5)jump(active+1)
    },{passive:true})
    // Thumbnail clicks expand inline. A second click opens the normal full-screen player.
    let pressed=null
    list.addEventListener('pointerdown',e=>{
      pressed=e.target.closest('.promo:not(.selected) .m')
    },true)
    list.addEventListener('pointercancel',()=>{pressed=null},true)
    list.addEventListener('click',e=>{
      const btn=e.target.closest('button.m')
      const expand=e.detail>0&&btn===pressed
      pressed=null
      if(!btn)return
      const n=items.findIndex(it=>it.watch===btn)
      if(n>=0&&(n!==active||expand)){e.preventDefault();e.stopPropagation();jump(n)}
    },true)
    U.addEventListener('keydown',e=>{
      if(!engaged||e.ctrlKey||e.metaKey||e.altKey)return
      const delta=({ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1})[e.key]
      if(!delta)return
      if(active+delta<0||active+delta>last)return
      e.preventDefault();jump(active+delta)
      items[active].watch.focus({preventScroll:true})
    })
    new ResizeObserver(()=>measure()).observe(U)
    new ResizeObserver(()=>measure()).observe(cap)
    U.addEventListener('scroll',update,{passive:true})
    return {enter,update,jump,current,reach(el){const i=items.findIndex(it=>it.el===el);if(engaged&&i>=0){jump(i,true);return true}return false}}
  })()


  // The renderer reads yo to move the cassette out, rotate it and load the other side.
  var Mt=null;
  function Wt(){return pe.tape || Fe[0]}
  function readerGallery(button){
    if(button.closest('[data-reel]'))return button.closest('[data-reel]').querySelectorAll('button.m')
    const profiles=button.closest('.profiles')
    return profiles ? profiles.querySelectorAll('button.profile')
      : button.closest('[data-side]').querySelectorAll('button.m:not(.profile):not([data-reel] *)')
  }
  function readerPosition(){
    if(!de())return
    let now=U.scrollTop
    ln+=(now-As)*.011
    As=now
    yn=j(now/Math.max(1,U.scrollHeight-U.clientHeight))
    _s.style.setProperty('--at',yn.toFixed(3))
    U.classList.toggle('scrolled',now>12)
    const k=Wt()
    c('tn').textContent=(b || yo && Mn[k].length>=8 ? to[k].short : Mn[k])+(yo?' · B':'')
  }
  function readerShow(k,side,target){
    const current=gt(k)
    const keep=k==='code'&&U.dataset.book===k
    U.dataset.book=k
    yo=side==='b'
    for(const el of current.querySelectorAll('[data-side]'))el.hidden=el.dataset.side!==side
    for(const el of current.querySelectorAll('[data-flip]'))el.setAttribute('aria-pressed',el.dataset.flip===side)
    for(const el of c('toc').querySelectorAll('button'))el.setAttribute('aria-current',el.k===k)
    U.dataset.face=side
    Si()
    ra()
    cancelAnimationFrame(aa)
    U.scrollTop=As=0
    mt=true
    pa(k)
    labSession?.enter(k,side,target)
    promos.enter(k,side,target,keep)
    St()
    readerPosition()
    if(target&&!target.closest(".profiles")&&!(k==="code"&&side==="a")){
      if(b)it(true)
      requestAnimationFrame(()=>{
        if(!de()||!current.contains(target)||current.hidden)return
        const pad=current.querySelector('.tapehead').offsetHeight+22
        U.scrollTop=Math.max(0,target.getBoundingClientRect().top-current.getBoundingClientRect().top-pad)
        if(k==='brand')labSession.arrive(target)
      })
    }
  }
  function ko(k,move,at){
    for(const name of Fe)gt(name).hidden=name!==k
    const target=at&&c('p-'+at)
    const side=target?.closest?.('[data-side]')?.dataset.side||'a'
    readerShow(k,side,target)
    if(!target&&document.activeElement?.closest('section[hidden]'))c('h-'+k).focus({preventScroll:true})
  }
  function Ml(k,at){
    c('mat').hidden=true
    pe={tape:k}
    Ut('work')
    if(!U._sk){
      U._sk=1
      for(const preview of ei){
        preview.addEventListener('playing',()=>preview.classList.add('on'))
        if(preview.closest('.feature,.cinema'))Ll.observe(preview)
      }
    }
    ko(k,false,at)
    c('h-'+k).focus({preventScroll:true})
  }
  function Jn(next){
    if(!de())return
    yo=false
    const prev=_, focus=U.contains(document.activeElement)||ho.contains(document.activeElement)
    Ut(next)
    U.dataset.book=""
    promos.enter(null,"a")
    St()
    if(focus && next!=='apart'&&!pe.make)(next==='idle'?c('list').querySelector('[data-id="'+prev+'"]'):c('babout'))?.focus({preventScroll:true})
  }
  function sr(){if(de()){W.duck(false);St()}}
  U.addEventListener('click',event=>{
    const button=event.target.closest('[data-flip],[data-turn],[data-next]')
    if(!button||!de())return
    const {flip,turn,next}=button.dataset
    if(next){
      ut({tape:next})
      c('h-'+next).focus({preventScroll:true})
      return
    }
    const side=flip||turn
    if(U.dataset.face===side)return
    W.click(.2,760)
    readerShow(Wt(),side,Wt()==="brand"&&!turn ? labSession.pair(side) : null)
    if(turn)gt(Wt()).querySelector('[data-flip="'+side+'"]').focus({preventScroll:true})
  })
  addEventListener('resize',readerPosition)


  var cn = "", bn = () => {
    if (Mt !== null) return Mt;
    let [e, t] = An().split(":");
    return +e + t / 60;
  }, rr = () => {
    let e = /* @__PURE__ */ new Date(), t = (+gr.format(e).slice(0, 2) - e.getUTCHours() + 48) % 24, o = Math.floor((e - Date.UTC(e.getUTCFullYear(), 0, 0)) / 864e5);
    return xs(bn(), vs(o, t === 17 ? 1 : 0));
  }, pe = {}, Dt = 0, fn = null, Ze = (e) => e.about ? "#about" : e.apart ? "#apart" : e.make ? "#make" : e.tape ? "#" + e.tape : "#", oo = (e, t) => Ze(e) === Ze(t), Tl = (e) => {
    if (c("p-" + e)) return e;
    let t = e.replace(/-\d+$/, "");
    return Object.keys(to).find((o) => o.replace(/-\d+$/, "") === t) || e;
  }, ma = () => {
    let e = Tl(location.hash.replace(/^#(tape\/)?/, "")), t = /^[a-z]\w*-[\w-]+$/.test(e) && c("p-" + e)?.querySelector("button.m");
    return t ? { tape: t.closest("section").dataset.k, see: e } : Fe.includes(e) ? { tape: e } : ["about", "apart", "make"].includes(e) ? { [e]: 1 } : {};
  }, ni = (e) => e.closest("li").id.slice(2), Nt = (e, t, o) => {
    try {
      history[e](t, "", o);
    } catch {
      try {
        history[e](t, "");
      } catch {
      }
    }
  };
  function ga(e) {
    if (pe = e, Rt = 0, ai(null), yt(), Ot && Ri(0), e.about) {
      Al(), Jn("about"), Ut("about");
      return;
    }
    if (e.apart) {
      Jn("idle"), _ && Ba(), Ut("apart"), vo(0);
      return;
    }
    if (e.make) {
      Jn("idle"), _ && Ba(), Ut("make"), b || setTimeout(() => pe.make && c("mk").focus({ preventScroll: true }), I ? 0 : 650);
      return;
    }
    if (e.tape) {
      de() ? (ko(e.tape, true, e.at), bi()) : Ml(e.tape, e.at), _ !== e.tape && Xs(e.tape);
      return;
    }
    Jn("idle"), _ ? Ba() : Ut("idle");
  }
  function ut(e) {
    if (oo(e, pe)) {
      yt(), e.at && ko(e.tape, true, e.at);
      return;
    }
    let t = Ze(pe);
    ga(e), Dt ? fn = e : Nt("pushState", { from: t, q: e }, Ze(e));
  }
  function Ai() {
    if (Dt) {
      if (Dt = 0, fn) {
        let e = fn;
        fn = null, Nt("pushState", { from: history.state ? Ze(history.state.q || {}) : "#", q: e }, Ze(e));
      } else oo(history.state?.q || ma(), pe) || Nt("replaceState", { ...history.state, q: pe }, Ze(pe));
      c("big").open && Ei();
    }
  }
  function Qt() {
    let e = pe.about && _ ? { tape: _ } : {};
    if (oo(e, pe)) return;
    let t = history.state;
    if (ga(e), Dt) {
      fn = e;
      return;
    }
    t?.from === Ze(e) ? (Dt = 1, history.back(), setTimeout(Ai, 500)) : Nt("replaceState", { from: t?.from, q: e }, Ze(e));
  }
  addEventListener("popstate", (e) => {
    if (Dt) {
      Ai();
      return;
    }
    let t = c("big").open;
    Ci.close();
    let { see: o, ...n } = e.state?.q || ma();
    oo(n, pe) || ga(n), o ? cr(n, o) : t || fr();
  });
  var lr = (e) => {
    de() && (Ci([...readerGallery(e)], e), Ei(e));
  }, Ei = (e = Ci.tile()) => Nt(history.state?.big ? "replaceState" : "pushState", { from: Ze(pe), q: pe, big: 1 }, "#" + ni(e)), cr = (e, t) => {
    Nt("replaceState", { q: e }, Ze(e)), ko(e.tape, false, t), requestAnimationFrame(() => requestAnimationFrame(() => {
      de() && oo(e, pe) && !c("big").open && lr(c("p-" + t).querySelector(".m"));
    }));
  }, fr = () => {
    history.state?.big && (Dt = 1, history.back(), setTimeout(Ai, 500));
  }, Sl = () => {
    St(), !c("big").open && (!history.state?.big && !Dt && Nt("replaceState", { ...history.state, q: pe }, Ze(pe)), fr(), sr());
  }, qo = null;
  function ai(e) {
    e !== qo && C === "idle" && ct(e ? yi(e) : Ii()), qo = e;
  }
  var Ll = new IntersectionObserver((e) => {
    for (let t of e) t.target._near = t.isIntersecting, t.target._in = t.intersectionRatio >= 0.5;
    St();
  }, { root: U, threshold: [0, 0.5] });
  {
    let e = { up: Qt, play: () => {
      ur(), St();
    }, sound: ya, light: () => Po(), prev: () => ut(ti(-1)), next: () => ut(ti(1)) };
    ho.querySelectorAll("[data-act]").forEach((r) => r.onclick = () => e[r.dataset.act]());
    let t = null, o = 0, n = 0, s = 0;
    ho.addEventListener("touchstart", (r) => {
      cancelAnimationFrame(aa), t = r.touches[0].clientY, n = r.timeStamp, o = s = 0;
    }, { passive: true }), ho.addEventListener("touchmove", (r) => {
      if (r.target.closest("#toc") || b && !te) return;
      let w = r.touches[0].clientY, E = t - w;
      !s && Math.abs(E) < 8 || (s = 1, r.preventDefault(), U.scrollBy(0, E), o = 0.6 * o + 0.4 * E / Math.max(1, r.timeStamp - n), t = w, n = r.timeStamp);
    }, { passive: false }), ho.addEventListener("touchend", (r) => {
      if (!s) return;
      r.preventDefault();
      let w = performance.now(), E = (N) => {
        let J = Math.min(32, N - w);
        w = N, U.scrollBy(0, o * J), o *= Math.exp(-J / 325), Math.abs(o) > 0.03 && (aa = requestAnimationFrame(E));
      };
      aa = requestAnimationFrame(E);
    });
    for (let r of ["wheel", "touchmove"]) U.addEventListener(r, () => mt = true, { passive: true });
    U.addEventListener("scroll",()=>{
      if(!de())return
      if(Math.abs(As-U.scrollTop)>2)No(0)
      if(v.k&&!b)yt()
      readerPosition()
    },{passive:true})
    let l = [0, 1].map(() => document.createElement("div"));
    Fe.forEach((r, w) => {
      let E = se("button");
      E.type = "button", E.k = r, E.append(se("span", "", Mn[r]), se("span","n",yi(r))), E.onclick = () => {
        No(0), it(true), r === pe.tape ? ko(r, true) : ut({ tape: r }), gt(r).querySelector("h2").focus({ preventScroll: true });
      }, l[w < 3 ? 0 : 1].append(E);
    }), c("toc").firstElementChild.append(...l);
  }
  c("tch").onclick = () => No(c("toc").inert);
  addEventListener("pointerdown", (e) => e.target.closest?.("#toc,#tch") || No(0));
  var Ci = is(c("big"), { calm: I, say: Ln, skel: Sn, change: Sl, moved: (e) => Dt || Ei(e), link: (e) => location.href.split("#")[0]+"#"+ni(e), by: (e) => e.dataset.by || to[ni(e)]?.by, drawn: tr, reach: (e) => {
    const t=e.closest("li"), frame=t.getBoundingClientRect(), top=U.getBoundingClientRect().top
    if(t.id==="p-brand-prime")labSession.show("final")
    if(e.classList.contains("profile") || promos.reach(t))return
    if(frame.top<top+64||frame.bottom>innerHeight-74){
      if(b)it(true)
      U.scrollTop+=frame.top-top-Math.max(90,(U.clientHeight-frame.height)/2)
    }
  } });
  U.querySelectorAll("button.m").forEach((e) => e.onclick = () => lr(e));
  function ur() {
    if (!_) {
      ut({ tape: Fe[0] });
      return;
    }
    eo("play"), W.click(0.2), Ne = !Ne, (Ne ? W.pause() : ae === _ && W.play(ae)), ki("play", Ne ? "Play" : "Pause");
  }
  function ya() {
    W.mute = !W.mute, eo("sound"), W.click(0.2);
    for (let e of [c("bsound"), ho.querySelector("[data-act=sound]")]) Ln(e, W.mute ? "Sound off" : "Sound on");
    c("bsound").setAttribute("aria-pressed", !W.mute), Sr("vol", `VOL
` + (W.mute ? 0 : Math.round(W.vol * 10)));
  }
  var Oo = false;
  function Po(e) {
    e !== 1 && (Oo = true);
    let t = Be = Be === "dark" ? "light" : "dark";
    Vt?.set(t, I), re.dataset.mood = t, W.click(0.35, 300), Ln(c("blight"), t === "dark" ? "Lights off" : "Lights on"), c("blight").setAttribute("aria-pressed", t === "light"), ki("light", t === "dark" ? "Lights off" : "Lights on"), e !== 1 && sn();
  }
  function qi() {
    W.click(0.2), pe.about ? Qt() : ut({ about: 1 });
  }
  var zs = 0, dr = 0, Al = () => {
    if (!zs) {
      zs = 1;
      for (let e of c("about").querySelectorAll("img[data-a]")) e.src = asset(e.dataset.a), Sn(e);
    }
  };
  c("about").addEventListener("scroll", () => {
    let e = c("about");
    dr = b ? 0 : e.scrollTop / Math.max(1, e.scrollHeight - e.clientHeight);
  }, { passive: true });
  var jo = { b: "#17181b", motion: "#c62d14", product: "#1c45c9", cg: "#f2a7b5", writing: "#d8d0bd", code: "#2a2a2e", brand: "#f3b81f" }, El = { light: { b: "#17181b", motion: "#f1d2ca", product: "#cdd7ee", cg: "#f3d5dc", writing: "#ebe5d6", code: "#d2d3d6", brand: "#f3e3b4" }, dark: { b: "#dcdedf", motion: "#2a1613", product: "#121b34", cg: "#2a1b20", writing: "#211f19", code: "#101113", brand: "#262010" } }, wa = { light: "#dfe1e2", dark: "#141518" }, ba = { motion: "l", product: "l", code: "l" }, hr = (e) => [1, 3, 5].map((t) => {
    let o = parseInt(e.slice(t, t + 2), 16) / 255;
    return o < 0.04045 ? o / 12.92 : ((o + 0.055) / 1.055) ** 2.4;
  }), Cl = (e) => "#" + e.map((t) => Math.round(255 * (t < 31308e-7 ? t * 12.92 : 1.055 * t ** (1 / 2.4) - 0.055)).toString(16).padStart(2, 0)).join(""), Os = 0, un = "", dn = "", pn = hr(wa[Be]), Eo = [...pn], mr = () => {
  };
  function kn(e) {
    Tn = e, !b && re.classList.contains("flat") && (e = "");
    let t = Xe && Xe.k === e && Xe.t < 4.1, o = e && C === "work" && !t, n = e === "b", s = e ? o ? El[Be][e] : jo[e] : wa[Be];
    if (s === un) return;
    un = s, pn = hr(s), mr(s);
    let l = !e || o ? Be === "dark" !== n ? "l" : "d" : ba[e] || "d";
    clearTimeout(Os), I || !T || l === re.dataset.ink ? re.dataset.ink = l : Os = setTimeout(() => re.dataset.ink = l, b ? 90 : 330), b || re.style.setProperty("--bg", s);
  }
  var Pi = (e) => {
    if (kn(Tn), !b) {
      dn = "";
      return;
    }
    let t = I ? 1 : 1 - Math.exp(-e * 7);
    Eo = Eo.map((n, s) => n + (pn[s] - n) * t), Eo.reduce((n, s, l) => n + Math.abs(s - pn[l]), 0) < 4e-3 && (Eo = [...pn]);
    let o = Cl(Eo);
    o !== dn && (dn = o, re.style.setProperty("--bg", o));
  };
  function Kt(e, t) {
    if (!e || C === "make") return;
    if (C === "apart") {
      let s = Vn.findIndex((l) => l[0] === t);
      s >= 0 && vo(s, 1);
      return;
    }
    if (e === "handle") {
      W.click(0.4, 500), ut({ apart: 1 });
      return;
    }
    (e === "spk" || e === "charm" || e.startsWith("stk:")) && Vo(1);
    let o = (s) => {
      eo(s < 0 ? "prev" : "next"), ut(ti(s));
    }, n = () => {
      eo("eject"), _ && Qt();
    };
    if (e.startsWith("tape:")) {
      let s = e.slice(5);
      s === _ && !pe.about ? Qt() : ut({ tape: s });
    } else e === "door" ? _ ? Qt() : ut({ tape: "motion" }) : e === "spk" ? (Bt = 1, W.click(0.35, 120), v.k === "spk" && (Wo = (Wo + 1) % Lo.tracks.length), Zt("spk", 1)) : e === "charm" ? (T.nudge(2.2), Zt("charm", 1)) : e.startsWith("stk:") ? (Hl(e.slice(4)), Zt(e, 1)) : e.startsWith("key:") && { play: () => {
      ur(), St();
    }, prev: () => o(-1), next: () => o(1), eject: n, sound: ya }[e.slice(4)]();
  }
  c("bsound").onclick = ya;
  c("blight").onclick = () => Po();
  c("babout").onclick = qi;
  document.addEventListener("visibilitychange", () => (W.sleep(document.hidden),St()));
  addEventListener("keydown", (e) => {
    if (e.defaultPrevented || c("big").open || c("cutbook").open || c("resume-reader").open || c("lab-tour").open || c("po").open || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") {
      if (!c("toc").inert) {
        No(0), c("tch").focus();
        return;
      }
      c("mat").hidden ? v.k ? yt() : te ? it(false) : Qt() : c("mx").click();
      return;
    }
    let t = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!(t && C === "make")) {
      if (t && C === "apart") {
        vo(ft + t, 1);
        return;
      }
      t && de() && !e.target.closest?.("a,input,.strip") && Kt(t < 0 ? "key:prev" : "key:next");
    }
  });
  document.querySelectorAll("#list .row").forEach((e) => {
    let t = e.dataset.id;
    e.style.setProperty("--tc", jo[t]), e.style.setProperty("--ti", ba[t] ? "#f8f7f3" : "#17171a"), e.onclick = () => Kt("tape:" + t);
    let o = () => {
      ve = "tape:" + t, ai(t);
    }, n = () => {
      ve = null, ai(null);
    };
    e.onpointerenter = (s) => s.pointerType !== "touch" && o(), e.onpointerleave = n, e.onfocus = () => e.matches(":focus-visible") && o(), e.onblur = n;
  });
  var ql = "#home,#about,#work", si = (e) => !(b && e.target.matches?.(ql)) && e.target.closest?.("button,a,.ui"), gr = new Intl.DateTimeFormat("en-GB", { timeZone: us, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }), An = () => gr.format(Date.now()), v = { k: null, pin: 0, el: c("card") }, Fi = () => ie < Vs ? " " : Se < 4 && !I ? "07" : An().slice(0, 5).replace(":", `
`), Ii = () => ie < Vs ? " " : _ ? ae === _ && Ae ? yi(ae) : "07" : Fi(), We = (() => {
    let e = {};
    for (let t of Ao.pieces) if(t.y) (e[_a(t.id)] ??= []).push({ work: t.id, tape: t.k });
    return Object.keys(e).sort().flatMap((t) => e[t].map((o, n, s) => ({ ...o, y: +t, at: +t + (s.length > 1 ? (n / (s.length - 1) - 0.5) * 0.8 : 0) })));
  })(), fa = 500, Pl = (e) => {
    let t = 0, o = 1;
    for (let n = 0; n < 18; n++) {
      let s = (t + o) / 2;
      0.96 * s * (1 - s) ** 2 + s ** 3 < e ? t = s : o = s;
    }
    return 2.16 * t * (1 - t) ** 2 + 3 * t * t * (1 - t) + t ** 3;
  }, Rt = 0, Qe = 0, Bo = 0, hn = 0, $t = 1, Ws = 0, sa = false, Rs = 0, Va = "", $o = null, Qn = "", te = false, bo = 0, Ds = 0, Yo = { idle: [0.62, 0.3], get apart() {
    return [Math.min(0.7, 1 - 186 / ce), 0.3];
  }, get make() {
    return [Math.min(0.62, 1 - 224 / ce), 0.3];
  }, about: [0.52, 0.3], work: [0.29, 0.145] }, yr = 0.76, at = () => C === "work" ? U : C === "about" ? c("about") : C === "idle" ? c("home") : null, zi = (e) => {
    re.classList.add("mv"), e && re.classList.add("lift"), clearTimeout(Ds), Ds = setTimeout(() => {
      re.classList.remove("mv"), te || re.classList.remove("lift");
    }, I ? 0 : 540);
  }, it = (e) => {
    if (bo = 0, !b || !at() || te === e) return;
    let t = at();
    te = e, e ? (Rt = 0, ri = 1, yt()) : ($o = null, ar(t, 0)), zi(1), ua(0);
  }, Vo = (e) => {
    b && (e && it(false), Rt = e && (C === "idle" || C === "about") ? 1 : 0);
  }, ua = (e) => {
    if (!b) {
      if (Qn) {
        Qn = "", $o = null, te = false, re.classList.remove("drawn", "lift", "mv", "deep");
        for (let r of ["--sc", "--y"]) re.style.removeProperty(r);
      }
      return;
    }
    let t = te && at()?.scrollTop > 8;
    t !== re.classList.contains("deep") && re.classList.toggle("deep", !!t);
    let o = $s(Math.round((Rt ? yr : Yo[C][0]) * ce)), n = Va !== C;
    (o !== Qe || n) && (sa = !n, hn = Bo, $t = I || !Va || Rs !== ce ? 1 : 0, Ws = performance.now(), Qe = o, $t || zi(te), n && (!de() && at() && (at().scrollTop = 0), te = false, bo = 0, $o = null, Va = C), Rs = ce), $t < 1 && ($t = Math.min(1, window.MANUAL ? $t + e * 1e3 / fa : (performance.now() - Ws) / fa)), Bo = $t < 1 ? Oe(hn, Qe, Pl($t)) : Qe;
    let s = Math.round((te ? Yo[C][1] * ce : Qe - 8 - (de() ? 28 : 0)) + bo), l = [Qe, s, te].join("|");
    l !== Qn && (Qn = l, re.classList.toggle("drawn", te), c("grab").setAttribute("aria-expanded", te), c("grab").setAttribute("aria-label", te ? "收起面板" : "展开面板"), re.style.setProperty("--sc", Qe + "px"), re.style.setProperty("--y", s + "px"));
  };
  c("home").addEventListener("scroll", () => {
    if (!b || !te || ($o = null, c("home").scrollTop < 24)) return;
    let e = Yo.idle[1] * ce + 70;
    for (let t of c("list").children) {
      let o = t.getBoundingClientRect();
      o.top < e + 60 && o.bottom > e && ($o = t.dataset.id);
    }
  }, { passive: true });
  for (let e of ["home", "about"]) c(e).addEventListener("scroll", () => {
    b && !te && !Go && at() === c(e) && c(e).scrollTop > 1 && (c(e).scrollTop = 0);
  }, { passive: true });
  c("grab").onclick = () => it(!te);
  var ri = 0, vt = 0, Ua = -1, $e = We.length - 1, li = 0, Wo = 0, vn = 0, Ot = 0, uo = 0, Fo = 0, po = 0, Oi = "", Ns = "", jt = 0, Ve = -1, Xa = (e, t) => {
    let o = se("a", "", e);
    return o.href = t, t.startsWith("tel:") || (o.target = "_blank", o.rel = "noopener"), o;
  }, Fl = (e) => {
    let t = se("img");
    return t.loading = "lazy", t.src = asset(_o[e].image), t.width = t.height = 320, t.alt = _o[e].t, Sn(t), t;
  }, wr = ["films", "name", "charm", "night", "coffee", "cook"], Zn = (e) => {
    let t = se("div", "cv"), o = se("img");
    return o.decoding = "async", o.src = asset(to[Ao.tapes[[5,2,1,0,3,4][wr.indexOf(e)]].v].image), o.width = 1440, o.height = 480, o.alt = "", t.append(o), t;
  }, Il = { music() {
    let e = se("div", "cv c4");
    for (const t of Ao.tapes)e.append(Fl(_o.findIndex(p=>p.id===t.v)));
    return e;
  }, films: () => Zn("films"), name: () => Zn("name"), facts: () => Zn(wr[3 + vn]), spk: () => {
    let e = se("div", "cv ck");
    return e.append(se("div", "ct", An())), e;
  }, charm: () => Zn("charm") }, va = { spk() {
    const k = _ || Fe[Wo%Fe.length], song=tracks[k]; return [se("p","",yi(k)+"　"+Mn[k]),se("p","",song.title+" · "+song.style)];
  }, charm() {
    let e = se("ul");
    for (let [t, o, n] of ps) {
      let s = se("li"), l = Xa("", n);
      l.append(se("b", "", t), se("span", "", o)), s.append(l), e.append(s);
    }
    return [e];
  }, dial() {
    let e = We[$e], t = to[e.work], o = se("button", "cg");
    return o.type = "button", o.append(se("b", "", t.t)), o.onclick = Wi, [o];
  }, "stk:music":()=>[se("p","","六卷磁带，A 面看作品，B 面看幕后。")],"stk:films":()=>[se("p","","从家居短片、职场口播到 AI 工具，我把策划、拍摄和剪辑放进同一个作品集。")],"stk:name":()=>[se("p","","我是张元通，短视频编导。打开个人简历查看工作经历。")], "stk:facts": () => [se("p", "", $n[vn][1])] }, zl = () => {
    let e = We[$e].work, t = se("img", "ci");
    return t.decoding = "sync", t.src = Za(e), Us.has(Za(e)) || Sn(t), [0, 1, -1].forEach((o) => We[$e + o] && gl(We[$e + o].work)), t.width = 1600, t.height = 900, t.alt = "", t;
  }, Ol = { spk: () => [ds, "#ff5a1f"], charm: () => ["联系张元通", "#ff5a1f"], "stk:music": () => ["作品", "#1c45c9", "l"], "stk:films": () => ["Film · Design · AI", "#c62d14", "l"], "stk:name": () => ["ZYT 08", "#2a2a2e", "l"], "stk:facts": () => [$n[vn][0], "#f3b81f"], dial: () => {
    let e = We[$e];
    return [Mn[e.tape] + ", " + e.y, jo[e.tape], ba[e.tape]];
  } }, Wl = (e) => {
    let [t, o, n] = Ol[e](), s = se("div", "cs"), l = se("div", "cw " + e.split(":")[0]);
    return s.style.background = o, s.style.color = n ? "#f8f7f3" : "#17171a", s.append(se("b", "", t), se("span", "", "07")), l.append(...va[e]()), [e === "dial" ? zl() : Il[e.replace("stk:", "")](), s, l];
  }, br = { handle: "Take the boombox apart", spk: "Local time and music", charm: "联系张元通", dial: "Find a work by year", "stk:music": "Sticker: music", "stk:films": "Sticker: hiphop, kpop, sci-fi", "stk:name": "Sticker: ZYT 08", "stk:facts": "Sticker: side A" }, Rl = { music: "LP", films: `SCI
FI`, name: "ZYT", facts: "A" };
  function kr(e = 0) {
    let [t, o, n, s] = gn(v.k);
    t += e, n += e;
    let l = v.el.offsetWidth, r = v.el.offsetHeight, w, E;
    if (v.k === "charm") {
      let N = c("home").querySelector("h1")?.getBoundingClientRect().bottom || 0, J = c("list").getBoundingClientRect().top;
      w = t - l - 14, E = (o + s) / 2 - r / 2, C === "idle" && (J - N > r + 8 ? E = (N + J - r) / 2 : w = n + 14);
    } else v.k === "dial" ? (w = n + 14, E = o - r + 40) : v.k === "spk" ? (w = t - l - 14, E = o) : (w = t - l - 14, E = s - r + 6);
    return [Math.round(j(w, 12, innerWidth - l - 12)), Math.round(j(E, 12, innerHeight - r - 12)), r];
  }
  function ci() {
    let e = v.lock;
    if (b || !v.k || !gn) {
      v.el.style.translate = "", v.lock = null;
      return;
    }
    if (!e || e.k !== v.k || e.win !== innerWidth + "x" + innerHeight) v.lock = { k: v.k, win: innerWidth + "x" + innerHeight, p: kr(wi()), q: null, n: 0 };
    else if (v.el.offsetHeight !== e.p[2] && !/^(spk|charm)$/.test(v.k)) {
      let t = v.el.offsetHeight;
      e.p = [e.p[0], j(e.p[1] + e.p[2] - t, 12, innerHeight - t - 12), t];
    }
    v.el.style.translate = `${v.lock.p[0]}px ${v.lock.p[1]}px`;
  }
  function Dl() {
    let e = v.lock, t = e && !b && e.win === innerWidth + "x" + innerHeight && kr();
    if (!t) return ci();
    if (e.n = e.q && Math.hypot(t[0] - e.q[0], t[1] - e.q[1]) < 1 ? e.n + 1 : 0, e.q = t, e.n < 15 || Math.hypot(t[0] - e.p[0], t[1] - e.p[1]) < 80 || v.el.matches(":hover")) return;
    let o = v.el.style.translate;
    e.p = t, ci(), I || (v.an = v.el.animate([{ translate: o }, { translate: v.el.style.translate }], { duration: 320, easing: "cubic-bezier(.32,.72,0,1)" }));
  }
  var En = () => {
    clearTimeout(uo), clearTimeout(Fo), uo = Fo = 0;
  }, en = (e) => ve === "tape:" + e || $o === e && b && C === "idle" || v.k === "dial" && We[$e].tape === e;
  function Nl(e) {
    let t = v.el, o = t.querySelector(".cb:not(.out)"), n = t.classList.contains("on") && e !== "dial" && !I, s = n && t.getBoundingClientRect(), l = se("div", "cb");
    if (l.append(...Wl(e)), n) {
      let N = getComputedStyle(o);
      Object.assign(o.style, { width: o.offsetWidth + "px", padding: N.padding, gap: N.gap });
      for (let J of t.querySelectorAll(".cb.out")) J.remove();
      o.classList.add("out"), o.inert = true, o.after(l), o.lastChild.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, fill: "forwards" }), o.animate([{ opacity: 1 }, { opacity: 1 }], 320).finished.catch(() => {
      }).then(() => o.remove());
    } else {
      for (let N of t.querySelectorAll(".cb")) N.remove();
      t.prepend(l);
    }
    if (t.dataset.k = e.split(":")[0], t.style.setProperty("--on", l.children[1].style.color), v.an?.cancel(), ci(), !n) return;
    let r = t.getBoundingClientRect(), w = { duration: 320, easing: "cubic-bezier(.32,.72,0,1)" }, E = (N) => b ? { height: N.height + "px" } : { height: N.height + "px", width: N.width + "px", translate: `${N.left}px ${N.top}px` };
    v.an = t.animate([E(s), E(r)], w);
    for (let N of l.children) N === l.lastChild ? N.animate([{ opacity: 0, translate: "0 6px" }, { opacity: 1, translate: "0 0" }], { duration: 240, delay: 100, easing: w.easing, fill: "backwards" }) : N.animate([{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }], w);
  }
  function Zt(e, t) {
    En();
    let o = v.k !== e;
    v.k = e, o && (v.lean = 0), t && !v.lean && !b && e.startsWith("stk:") && gn(e)[2] + wi() > innerWidth - 16 && (v.lean = de() ? 0 : 0.36), t ? v.pin = 1 : o && (v.pin = 0), Nl(e), v.el.setAttribute("aria-label", br[e]), v.el.inert = false, v.el.classList.add("on");
  }
  var fi = 0;
  function yt() {
    if (En(), !v.k) return;
    let e = v.k, t = v.el.contains(document.activeElement);
    v.k = null, v.pin = 0, v.el.classList.remove("on"), v.el.inert = true, e === "dial" && ct(Ii()), t && Ro[e] && (fi = 1, Ro[e].focus({ preventScroll: true }), fi = 0);
  }
  v.el.addEventListener("focusout", (e) => {
    e.relatedTarget && !v.el.contains(e.relatedTarget) && !b && yt();
  });
  function xn(e) {
    if (C === "apart" || C === "make") return;
    let t = e && va[e] ? e : null;
    if (t && t === v.k) {
      En();
      return;
    }
    if (t) {
      if (clearTimeout(Fo), Fo = 0, t === "dial") {
        Zt(t);
        return;
      }
      if (v.pin || uo && xn.k === t) return;
      clearTimeout(uo), xn.k = t, uo = setTimeout(() => Zt(t), 110);
    } else clearTimeout(uo), uo = 0, v.k && !v.pin && !Fo && (Fo = setTimeout(yt, 320));
  }
  function ea(e) {
    if (e = j(e, 0, We.length - 1), v.k === "dial" && e === $e) {
      En();
      return;
    }
    e !== $e && W.click(0.07, 2600), $e = e, Zt("dial"), (!_ || Ae) && ct(String(We[e].y).slice(2));
    let t = Ro.dial;
    t.setAttribute("aria-valuenow", e), t.setAttribute("aria-valuetext", to[We[e].work].t + ", " + We[e].y);
  }
  var Wi = () => {
    let e = We[$e];
    ut({ tape: e.tape, at: e.work });
  };
  function Hl(e) {
    nn.find((t) => t.k === e).v += 9, W.click(0.3, 1500), e === "facts" && (vn = (vn + 1) % $n.length), e === "music" && v.k === "stk:music" && (li = (li + (v.el.offsetWidth < 560 ? 12 : 24)) % _o.length), (!_ || Ae) && (ct(Rl[e]), po = 1.5, Oi = "");
  }
  function Ri(e) {
    Ot = e ? 1 : 0, e && Vo(1), yt(), Ln(c("bside"), e ? "Back to the tapes" : "See the speaker");
  }
  c("bside").onclick = () => Ri(!Ot);
  c("cx").onclick = () => yt();
  v.el.addEventListener("pointerleave", () => xn(null));
  var Ro = {};
  {
    let e = c("hr"), t = c("hrv"), o = () => t.textContent = Mt === null ? "当前 " + An().slice(0, 5) : String(Math.floor(Mt) % 24).padStart(2, 0) + ":" + String(Math.round(Mt % 1 * 60)).padStart(2, 0);
    e.value = bn(), o(), e.oninput = () => {
      Mt = +e.value % 24, Oo = false, cn = "", o();
    }, e.live = () => {
      Mt = null, Oo = false, cn = "", e.value = bn(), o();
    }, c("bmat").addEventListener("click", () => Mt === null && e.live()), c("bmat2").addEventListener("click", () => Mt === null && e.live());
  }
  b || (wa.light = ja(rr()));
  var ft = 0, go = null, ui = 0, di = 0, mo = Vn.map(([e, t, o], n) => {
    let s = se("li");
    return s.dataset.m = e, s.append(se("b", "", "0" + (n + 1)), se("span", "n", t), se("p", "", o)), s.onpointerenter = (l) => l.pointerType !== "touch" && (go = e), s.onpointerleave = () => go = null, c("ap").append(s), s;
  }), vo = (e, t) => {
    ft = (e + mo.length) % mo.length, ui = 0, t ? di = 1 : e || (di = 0), mo.forEach((o, n) => o.classList.toggle("at", n === ft)), c("an").textContent = ft + 1 + " / " + mo.length;
  };
  c("ax").onclick = () => Qt();
  c("al").onclick = () => vo(ft - 1, 1);
  c("ar").onclick = () => vo(ft + 1, 1);
  var Yt = "motion", ot = "", Tt = 0, vr = null, xr = c("ms").querySelectorAll("button"), Mr = (e) => {
    Yt = e, xr.forEach((t) => t.setAttribute("aria-pressed", t.dataset.k === e)), Tt = 2, C === "make" && (Tn = "");
  };
  xr.forEach((e) => {
    e.style.setProperty("--c", jo[e.dataset.k]), e.onclick = () => {
      W.click(0.25, 1300), Mr(e.dataset.k);
    };
  });
  Mr("motion");
  c("mk").oninput = () => {
    ot = c("mk").value.trim(), Tt = Math.max(1, Tt), c("mp").disabled = !ot, W.click(0.12, 2400);
  };
  c("mk").onkeydown = (e) => {
    e.key === "Enter" && (e.preventDefault(), c("mk").blur(), ot && c("mp").click());
  };
  for (let e of ["bmake", "bmake2"]) c(e).onclick = () => {
    W.click(0.2), ut({ make: 1 });
  };
  c("mb").onclick = () => Qt();
  const pi={save({filename,data}){const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}};
  c("mp").onclick = async () => {
    let e = vr?.();
    if (!e) return;
    W.click(0.4, 700);
    let t = await new Promise((n) => e.toBlob(n, "image/png")), o = c("pi");
    o.src && URL.revokeObjectURL(o.src), o.src = URL.createObjectURL(t), o.alt = "磁带 · "+ot, c("ps").hidden = !pi, c("ps").textContent = "保存图片", c("ps").onclick = async () => {
      try {
        await pi.save({ filename: "my-tape.png", data: t }), c("ps").textContent = "已保存";
      } catch (n) {
        (n?.code === "unavailable" || n?.name === "unavailable") && (c("ps").hidden = true);
      }
    }, c("po").showModal();
  };
  c("px").onclick = () => c("po").close();
  c("po").onclick = (e) => e.target === c("po") && c("po").close();
  var Tr = () => {
    ie < Do && (Qa = 5);
  };
  for (let e of ["wheel", "keydown"]) addEventListener(e, Tr, { passive: true });
  var H = null, Sr = (e, t) => {
    ie < Do || (Oi = e, po = 1.6, ct(t));
  }, Lr = (e, t) => {
    let o = e === "vol" ? "vol" : "tone", n = Math.round(W[o] * 10);
    o === "vol" && t > 0 && W.mute && ya(), W[o] = j(W[o] + t, 0, 1);
    let s = Math.round(W[o] * 10);
    s !== n && W.click(0.12, 700 + s * 90), Sr(o, (o === "vol" ? `VOL
` : `EQ
`) + s);
  };
  addEventListener("pointermove", (e) => {
    let t = e.clientX / innerWidth * 2 - 1;
    if (H) {
      let n = e.clientX - H.lx;
      if (H.lx = e.clientX, H.m += Math.abs(n), (H.h === "vol" || H.h === "tone") && C !== "apart") Lr(H.h, n / 170);
      else if (C === "apart") nt = j(nt + n * 7e-3, -1.1, 1.1);
      else if (H.h === "dial") {
        let s = Io(e);
        s?.h === "dial" && la(s.p);
      } else if (H.h === "handle") {
        if (da = j((H.y0 - e.clientY) / 70), da === 1 && C !== "apart") {
          H = null, Kt("handle");
          return;
        }
      } else (H.h || H.bg) && (nt = j(nt + n * 7e-3, -2.4, 2.4));
    }
    if (Ue.tx = t, Ue.ty = 1 - e.clientY / ce * 2, e.pointerType === "touch" || H || ie < Do) return;
    if (si(e)) {
      ve?.startsWith("tape:") || (ve = null), e.target.closest("#card") ? En() : xn(null);
      return;
    }
    let o = Io(e);
    if (ve = o?.h || null, C === "apart") {
      go = o?.id || null, ve = null, re.style.cursor = go ? "pointer" : "";
      return;
    }
    ve === "dial" && la(o.p), xn(ve), re.style.cursor = !ve || ve === "body" ? "" : ve === "vol" || ve === "tone" || ve === "dial" ? ve === "dial" ? "ns-resize" : "ew-resize" : "pointer";
  });
  var da = 0, Hs = 30, Ar = () => H && ["dial", "tone", "vol", "handle"].includes(H.h), Pe = null;
  addEventListener("touchstart", (e) => {
    let t = e.touches[0];
    Pe = b && e.touches.length === 1 && !e.target.closest("#card,#mat,#toc,#big,#cutbook,#resume-reader,#lab-tour,.lab-compare") ? { x: t.clientX, y: t.clientY, top: at()?.scrollTop || 0, in: !!e.target.closest("#grab") || t.clientY < (te ? Yo[C][1] * ce : Bo) && !e.target.closest("button,a") } : null;
  }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (!b || Ar() && !de() || !Pe || !at() || e.touches.length > 1 || Pe.done) return;
    let t = e.touches[0], o = t.clientX - Pe.x, n = t.clientY - Pe.y;
    if (Pe.v === void 0) if (te && (Pe.top <= 0 || Pe.in) && n > 0 && n >= Math.abs(o)) Pe.v = true;
    else {
      if (Math.hypot(o, n) < 6) return;
      Pe.v = Math.abs(n) > Math.abs(o) && (!te || (Pe.top <= 0 || Pe.in) && n > 0);
    }
    if (!Pe.v) return;
    (te ? n > Hs : n < -Hs) ? (Pe.done = 1, Rt ? Vo(0) : it(!te)) : bo = (te ? Math.max(0, n) : Math.min(0, n)) * 0.5;
  }, { passive: true });
  var Er = () => {
    bo && (bo = 0, zi(te));
  };
  addEventListener("touchcancel", () => {
    Er(), Pe = null;
  }, { passive: true });
  addEventListener("touchend", (e) => {
    if (Er(), !Pe) return;
    let t = e.changedTouches[0], o = t.clientX - Pe.x, n = t.clientY - Pe.y, s = Pe;
    Pe = null, !(s.done || te || Math.abs(n) < 44 || Math.abs(n) < Math.abs(o) * 1.3 || Ar()) && n > 0 && Vo(1);
  }, { passive: true });
  var Ka = 0;
  addEventListener("wheel", (e) => {
    if (!b || !at() || e.target.closest?.("#card,#mat,#toc,#big,#cutbook,#resume-reader,#lab-tour,.lab-compare") || Math.abs(e.deltaY) < 6) return;
    let t = performance.now(), o = t - Ka < 700;
    !te && e.deltaY > 0 ? o || (Ka = t, it(true)) : te && e.deltaY < 0 && at().scrollTop <= 0 && !o && (Ka = t, it(false));
  }, { passive: true });
  var mn = 0, fo = 0, tn = 0, on = 0, ra = () => {
    cancelAnimationFrame(mn), mn = 0;
  };
  for (let e of ["pointerdown", "keydown"]) addEventListener(e, ra, true);
  addEventListener("wheel", (e) => {
    if (c("cutbook").open || c("resume-reader").open || c("lab-tour").open || b || e.ctrlKey || !["about", "work"].includes(C) || e.target.closest?.("#about,#work,#card,#mat,#toc,#big,#cutbook,#resume-reader,#lab-tour,.lab-compare")) return ra();
    let t = at(), o = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? t.clientHeight : 1);
    if (!(!o || Math.abs(e.deltaX) > Math.abs(e.deltaY))) {
      if (t === U && (mt = true, Jt()), I || !Zs(e, e.deltaY)) {
        ra(), t.scrollTop += o;
        return;
      }
      if (!mn) {
        fo = tn = t.scrollTop, on = 0;
        let n = 0, s = (l) => {
          if (at() !== t) return ra();
          let r = Math.min(0.04, n ? (l - n) / 1e3 : 0.016), w = Math.exp(-15 * r), E = tn - fo, N = (on + 15 * E) * r;
          n = l, tn = fo + (E + N) * w, on = (on - 15 * N) * w, t === U && Jt();
          let J = Math.abs(tn - fo) < 0.4 && Math.abs(on) < 8;
          t.scrollTop = J ? fo : tn, mn = J ? 0 : requestAnimationFrame(s);
        };
        mn = requestAnimationFrame(s);
      }
      fo = j(fo + o, 0, t.scrollHeight - t.clientHeight);
    }
  }, { passive: true });
  addEventListener("focusin", (e) => {
    b && !te && at()?.contains(e.target) && e.target.matches(":focus-visible") && e.target.getBoundingClientRect().bottom > ce - (de() ? 80 : 8) && it(true);
  });
  addEventListener("keydown", (e) => {
    b && !te && ["PageDown", " ", "ArrowDown", "End"].includes(e.key) && !e.target.closest?.("button,a,input,[role=slider]") && it(true);
  });
  var hi = null, mi = -1e9;
  addEventListener("click", (e) => {
    performance.now() - mi < 350 && e.target.closest?.(".tp") && (e.stopPropagation(), e.preventDefault());
  }, true);
  addEventListener("pointerdown", (e) => {
    if (!T) {
      si(e) || (hi = e);
      return;
    }
    if (ie < Do) return Tr();
    if (e.button) return;
    let t = b && !!e.target.closest?.(".tp");
    if (si(e) && !t) return;
    let o = Io(e);
    v.k && o?.h !== v.k && !(va[o?.h] && (b || o.h !== "dial")) && yt(), H = { h: o?.h, lx: e.clientX, x0: e.clientX, y0: e.clientY, m: 0, btn: t, p: o?.p, id: o?.id, bg: !o && e.clientX > ee.left && e.clientY > ee.top && !b }, H.h === "dial" && C !== "apart" && ((v.k !== "dial" || e.pointerType === "touch") && la(o.p), v.pin = 1);
  });
  var Cr = (e) => {
    if (b && H && !["dial", "tone", "vol"].includes(H.h)) {
      let t = e.clientX - H.x0, o = e.clientY - H.y0;
      if (Math.abs(o) > 14 && Math.abs(o) > Math.abs(t)) {
        e.type === "pointerup" && e.pointerType !== "touch" && Math.abs(o) > 36 && (o < 0 ? Rt ? Rt = 0 : it(true) : te ? it(false) : Vo(1)), H.btn && (mi = performance.now()), H = null, nt = 0;
        return;
      }
      if (H.btn && Math.abs(t) > 14 && (mi = performance.now()), e.type === "pointerup" && Math.abs(t) < 8 && (te || (!H.h || H.h === "body") && !H.btn && !v.k) && H.y0 < Bo) {
        if (te) {
          it(false), H = null, nt = 0;
          return;
        }
        Vo(!Rt);
      }
      if (H.btn && Math.abs(t) <= 44) {
        H = null, nt = 0;
        return;
      }
    }
    if (b && C === "idle" && H && !["dial", "tone", "vol"].includes(H.h) && Math.abs(e.clientX - H.x0) > 44) Ri(e.clientX < H.x0);
    else if (Math.abs(nt) > 1.35 && !b && !de() && C !== "apart") {
      let t = C === "about";
      tt = !t && nt < 0 ? tt + 2 * Je : t && nt > 0 ? tt - 2 * Je : tt, qi();
    }
    H?.h === "dial" && C !== "apart" && e.type === "pointerup" && H.m < 8 && e.pointerType !== "touch" ? Wi() : H && e.type === "pointerup" && H.m < 8 && (H.h !== "dial" || C === "apart") && (C !== "apart" && (H.h === "vol" || H.h === "tone") ? Lr(H.h, H.h === "vol" ? W.vol > 0.95 ? -1 : 0.25 : W.tone > 0.95 ? -1 : 0.34) : Kt(H.h, H.id)), H && C === "apart" && zt && H.m >= 30 && e.type === "pointerup" && vo(ft + (e.clientX < H.x0 ? 1 : -1), 1), H = null, nt = 0, da = 0;
  };
  addEventListener("pointerup", Cr);
  addEventListener("pointercancel", Cr);
  var gi = (e, t) => {
    (b || ie >= xt) && (Se += t), Se > 2.2 && qr(), ua(t), de() && (Tn = _,re.classList.contains("flat") && _ && !Ae && (ae=_, Ae=true, !Ne && W.play(_), St())), Pi(t), ie < xt && performance.now() > 5e3 && Di();
  }, qr = () => re.classList.contains("ready") || re.classList.add("ready"), Di = () => {
    ie = xt, Se = Math.max(Se, 2.3);
  };
  (b || I || !oo(ma(), {})) && Di();
  Ut("idle");
  {
    let { see: e, ...t } = ma();
    Nt("replaceState", { q: t }, Ze(t)), oo(t, {}) || ga(t), e && cr(t, e);
  }
  Pi(1);
  var Gl = /* @__PURE__ */ (() => {
    let e = [], t = 0, o = 0;
    return (n) => {
      if (o < 0) return;
      if (n > 250) {
        e = [], t = ta;
        return;
      }
      if (ta > t && e.push(n), t = ta, e.length < 40) return;
      let s = e.sort((l, r) => l - r)[20];
      e = [], o && s > o * 0.88 ? (Ja(1), o = -1) : s > 27 ? o = Ja() ? s : -1 : o = o ? -1 : 0;
    };
  })();
  {
    let e = 0, t = 0, o = (n) => {
      if (requestAnimationFrame(o), document.hidden) {
        e = 0;
        return;
      }
      e && T && Gl(n - e * 1e3), n /= 1e3;
      let s = Math.min(0.05, n - e || 0.016);
      Ys = e ? Math.min(0.45, n - e - s) : 0, e = n, t += s, wl() || gi(t, s);
    };
    window.MANUAL ? window.step = (n, s = 1 / 30) => {
      for (let l = 0; l < n; l++) t += s, gi(t, s, l < n - 1);
    } : requestAnimationFrame(o);
  }
  re.classList.add("usable");
  {
    let e = window.EARLY;
    window.EARLY = 0, e?.b?.click();
  }
  {
    let e = document.createElement("canvas").getContext("2d"), t = (n) => {
      let s = n.firstChild?.nodeType === 3 && n.textContent.trim();
      if (!s) return;
      let l = getComputedStyle(n);
      e.font = `${l.fontWeight} 200px ${l.fontFamily}`;
      let r = n.matches("h1 span,#about h1") ? 0.045 : 0;
      n.style.textIndent = (e.measureText(s[0]).actualBoundingBoxLeft / 200 + r - ("AVWY".includes(s[0]) ? 0.02 : 0)).toFixed(4) + "em";
    }, o = () => document.querySelectorAll("h1,h1 span").forEach(t);
    document.fonts.addEventListener("loadingdone", o), document.fonts.load("500 40px Geist").then(o), new MutationObserver(o).observe(document.querySelector("main"), { subtree: true, childList: true, characterData: true });
  }
  var Gs = async()=>{}, Ft = () => window.MANUAL || performance.now() - js < 40 ? 0 : new Promise((e) => {
    let t = new MessageChannel();
    t.port1.onmessage = () => {
      js = performance.now(), e();
    }, t.port2.postMessage(0);
  }), js = 0, jl = 9;
  async function Bl() {
    let e = c("ldr"), t = (a) => e.style.setProperty("--p", a);
    t(0.08);
    await Promise.all(["500 40px Geist","600 40px Geist"].map(f=>document.fonts.load(f))).catch(()=>{});t(.32);
    let { THREE: l, V: r, lights: w, machineSteps: E, compact: N, makeTape: J } = window.ENGINE, ke = c("gl"), z = new l.WebGLRenderer({ canvas: ke, antialias: true, alpha: true, powerPreference: "high-performance" }), oe = new l.Scene(), O = new l.PerspectiveCamera(26, 1, 1, 240);
    z.autoClear = false, z.debug.checkShaderErrors = false, z.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 2 : 1.5)), z.shadowMap.enabled = true, z.shadowMap.type = l.PCFShadowMap, z.shadowMap.autoUpdate = false, z.toneMapping = l.NeutralToneMapping;
    let he = 0, Ee = "", Ke = () => {
      z.setSize(innerWidth, ke.clientHeight || innerHeight, false), qt = Gt = "";
    }, Q = z.getPixelRatio();
    Ja = (a) => {
      let i = z.getPixelRatio();
      return C === "make" ? true : !a && i <= 1 ? false : (z.setPixelRatio(a ? Q : Math.max(1, i * 0.75)), qt = Gt = "", true);
    }, await Ft();
    let le = w(z, oe, innerWidth < 760, Be);
    await Ft();
    let A = 44, X = 0, B = (a) => {
      let i = ce - a.bottom;
      z.setScissorTest(false), z.setViewport(0, 0, innerWidth, ce), z.setClearColor(0, 0), z.clear(), z.setViewport(a.left, i, a.width, a.height), z.setScissor(a.left, i, a.width, a.height), z.setScissorTest(true);
    }, xe = E(), Ye = xe.next(), Ht = 0;
    for (; !Ye.done; ) t(0.32 + Math.min(0.28, ++Ht * 0.28 / jl)), await Ft(), Ye = xe.next();
    await Ft(), T = Ye.value, Vt = le, Vt.mood !== Be && Vt.set(Be, true);
    let { B: Ce, mods: Le, deck: et, pile: k, tapes: G, part: q, charm: F, SLOT: x, ORG: y } = T, M = (a) => Le.find((i) => i.userData.id === a);
    oe.add(Ce);
    let S = [...q("keys", "caps").children], m = q("top", "power").children[0], R = q("dial", "knob").children[0], D = q("top", "roll").children[0];
    {
      let a = [...[1, 3, 4, 5, 6, 7].map((u) => S[u]), m, T.needle, T.face, ...T.vu, ...Object.values(T.stickers)], i = [R, D, F, T.door], p = /* @__PURE__ */ new Set([...a, ...T.frosts]);
      p.keep = /* @__PURE__ */ new Set([...T.lampR, T.deckGlow]), N(Ce, [...Le, ...Le.flatMap((u) => u.userData.parts), ...a, ...i, ...T.tubeG.children], p, Le.flatMap((u) => u.userData.parts));
      for (let u of G) {
        let g = /* @__PURE__ */ new Set();
        u.traverse((d) => {
          let L = d.material;
          L && (L.map || L.customProgramCacheKey().endsWith("tint")) && g.add(L);
        }), N(u, [u, ...u.hubs, ...u.packs], g);
      }
    }
    {
      let a = co;
      T.milk.value = a.fz;
      for (let i of T.frosts) i.roughness = a.fz;
      T.ior(a.io), T.bend(a.rf), T.disperse(a.dp), T.wear.value = a.wr;
    }
    let ye = [], no = new l.MeshBasicMaterial({ visible: false }), Ie = (a, i, p, u, g, d, L, h) => {
      let P = new l.Mesh(new l.BoxGeometry(u - p, d - g, h - L), no);
      P.position.set((p + u) / 2, (g + d) / 2, (L + h) / 2), P.userData.hit = i, a.add(P), ye.push(P);
    };
    for (let a of Le) {
      let i = a.userData;
      i.id === "rack" ? Ie(a, "handle", -0.85, 0.85, 0.92, 1.42, -0.68, -0.36) : Ie(a, "body", -i.W / 2, i.W / 2, -i.H / 2, i.H / 2, -i.d, 0.03);
    }
    Ie(T.door, "door", -0.89, 0.89, 0.03, 1.27, -0.02, 0.09), Ie(M("speaker"), "spk", -1.12, 1.12, -1.12, 1.12, 0.03, 0.07), Ie(M("timeline"), "dial", -0.33, 0.33, -0.5, 0.5, 0.03, 0.07), Ie(M("dial"), "tone", -0.24, 0.24, -0.24, 0.24, 0.03, 0.34), Ie(M("top"), "vol", -0.7, -0.3, -0.02, 0.29, -0.36, 0.02), Ie(M("top"), "key:sound", -0.26, 0.08, 0.1, 0.22, -0.42, -0.1);
    for (let a in T.stickers) {
      let i = T.stickers[a], [p, u] = i.userData.box;
      Ie(i, "stk:" + a, -p / 2, p / 2, -u / 2, u / 2, 0, 0.05);
    }
    {
      let a = M("keys");
      Ie(a, "key:play", -0.21, 0.21, -0.06, 0.17, 0.03, 0.15), ["prev", "next", "eject"].forEach((i, p) => Ie(a, "key:" + i, (p - 1) * 0.14 - 0.065, (p - 1) * 0.14 + 0.065, -0.21, -0.075, 0.03, 0.13));
    }
    Ie(F, "charm", -0.24, 0.12, -1.45, 0.05, -0.12, 0.14);
    let ao = ((a) => Object.assign(a.clone(), { onBeforeCompile: a.onBeforeCompile, customProgramCacheKey: a.customProgramCacheKey, emissive: new l.Color("#ff5a1e") }))(S[1].material);
    S[1].material = ao;
    let Cn = ao.color.clone(), He = Cn.clone().multiplyScalar(0.5), At = 0, Ge = new l.Mesh(new l.PlaneGeometry(0.78, 0.54), new l.ShaderMaterial({ uniforms: { k: { value: 0 } }, transparent: true, depthWrite: false, toneMapped: false, vertexShader: "varying vec2 v;void main(){v=(uv-.5)*vec2(.78,.54);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 v;uniform float k;void main(){float d=length(max(abs(v)-vec2(.2,.085),0.));float a=1.-clamp(d/.16,0.,1.);gl_FragColor=vec4(1.,.36,.1,a*a*.75*k);
#include <colorspace_fragment>
}` }));
    Ge.position.set(0, 0.05, 0.075), Ge.renderOrder = 1.5, Ge.castShadow = false, S[1].parent.add(Ge);
    let qn = (a) => Object.assign(a.clone(), { onBeforeCompile: a.onBeforeCompile, customProgramCacheKey: a.customProgramCacheKey });
    oa = [["play", [S[1], S[3], S[4]], 0.055], ["prev", [S[5]], 0.045], ["next", [S[6]], 0.045], ["eject", [S[7]], 0.045], ["sound", [m], 0.035, "y"]].map(([a, i, p, u = "z"]) => {
      let g = [];
      if (a !== "play") for (let d of i) d.traverse((L) => {
        if (L.isMesh && !L.material.map && L.material.color) {
          let h = g.find((P) => P.from === L.material);
          h || g.push(h = { from: L.material, m: qn(L.material), c: L.material.color.clone() }), L.material = h.m;
        }
      });
      return { h: a, o: i, d: p, ax: u, ms: g, p0: i.map((d) => d.position[u]), x: 0, v: 0, dn: 0 };
    }), Fe.forEach((a, i) => {
      let p = G[i], u = document.createElement("button");
      u.type = "button", u.className = "tp ui", u.setAttribute("aria-label", "磁带 "+Mn[a]), u.onclick = () => Kt("tape:" + a), u.onpointerenter = (g) => g.pointerType !== "touch" && (ve = "tape:" + a), u.onpointerleave = () => ve = null, u.onfocus = () => {
        u.matches(":focus-visible") && (ve = "tape:" + a);
      }, u.onblur = () => ve = null, c("tapes").append(u), k.add(p), Ie(p, "tape:" + a, -0.75, 0.75, -0.48, 0.48, -0.1, 0.1), It[a] = { id: a, i, g: p, b: u, f: 0, u: 0, vu: 0, h: 0, y: x(5 - i) };
    });
    let fe = { a: { value: new l.Color(un) }, b: { value: new l.Color(un) }, o: { value: new l.Vector3(0, 0, 1) }, t: { value: 9 }, g: { value: new l.Color(un) }, f: { value: 0 } }, st = new l.Mesh(new l.PlaneGeometry(2, 2), new l.ShaderMaterial({ uniforms: fe, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: "varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,.9999,1.);}", fragmentShader: `varying vec2 v;uniform vec3 a,b,o,g;uniform float t,f;void main(){float d=length((v-o.xy)*vec2(o.z,1.));gl_FragColor=vec4(f>.5?g:mix(a,b,1.-smoothstep(t-.012,t,d)),1.);
#include <colorspace_fragment>
}` }));
    st.frustumCulled = false, st.renderOrder = -9, st.castShadow = false, st.userData.wall = 1, oe.add(st), mr = (a) => {
      if (fe.a.value.copy(fe.b.value), fe.b.value.set(a), b) return;
      let i = et.g.localToWorld(r(0, 0.06, 0)).project(O), p = Number.isFinite(i.x + i.y);
      fe.o.value.set(p ? i.x : 0, p ? i.y : 0, lt.width / lt.height), fe.t.value = I || !p ? 99 : 0;
    }, T.glass.envMapIntensity = 0.14, T.glass.opacity = 0.36;
    let xa = T.SW, Ma = T.SH, Ni = { x: { value: 0 } }, Pn = new l.Mesh(new l.PlaneGeometry(xa, Ma), new l.ShaderMaterial({ uniforms: Ni, transparent: true, toneMapped: false, depthWrite: false, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 v;uniform float x;void main(){vec2 p=(v-.5)*vec2(${xa},${Ma}),q=abs(p)-vec2(${xa / 2},${Ma / 2})+.05;float e=length(max(q,0.))+min(max(q.x,q.y),0.)-.05,w=fwidth(e);float in1=1.-smoothstep(-w,0.,e);
float s=p.x+p.y*.55-x,f=fwidth(s),b=smoothstep(-f,f,s+.62)*(1.-smoothstep(-f,f,s+.2))+.6*smoothstep(-f,f,s+.13)*(1.-smoothstep(-f,f,s+.05));
float rimL=smoothstep(-.016-w,-.016,e)*(.35+.65*smoothstep(-.3,.6,p.y-p.x*.3));
float a=b*.13+rimL*.5;gl_FragColor=vec4(vec3(1.),min(a,.7)*in1);
#include <colorspace_fragment>
}` }));
    Pn.position.set(0, 0.06 - T.HY, 0.2075 - T.HZ), Pn.renderOrder = 2.2, Pn.castShadow = false, T.door.add(Pn);
    let Ta = (a) => a.id === ae && a.id === _ && a.f !== (yo ? 1 : 0);
    an = () => !!ae && It[ae].f === 1;
    let rt = 0, Pr = (a, i) => {
      let p = i.some((d) => Ta(d) || d.u > 0 && d.u < 1 || d.u === 1 && d.id !== _ || d.id === _ && d.u < 1), u = rt;
      rt = I ? +p : j(rt + (p ? a / 0.26 : -a / 0.36)), u < 1 && rt === 1 && W.click(0.1, 500), u > 0 && !rt && W.click(0.25, 900);
      let g = p ? 1 - (1 - rt) ** 2 : rt * rt * (3 - 2 * rt);
      T.door.rotation.x = g * Je / 2;
    }, Uo = { fz: [co.fz, (a) => {
      T.milk.value = a;
      for (let i of T.frosts) i.roughness = a;
    }], io: [co.io, T.ior], rf: [co.rf, T.bend], dp: [co.dp, T.disperse], wr: [co.wr, (a) => {
      T.wear.value = a;
    }] };
    for (let a in Uo) {
      let i = c(a), [p, u] = Uo[a], g = (d) => {
        u(d), c(a + "v").textContent = d.toFixed(2), qt = "";
      };
      i.oninput = () => {
        g(+i.value), sn();
      }, i.put = (d) => {
        i.value = d, g(d);
      }, i.def = p;
    }
    let Hi = () => ({ fz: +c("fz").value, io: +c("io").value, rf: +c("rf").value, dp: +c("dp").value, wr: +c("wr").value, sd: T.shuffle.value, mood: Be, at: Oo ? Date.now() : 0 });
    sn = () => {
      let a = Hi();
      c("mc").value = Na(a), rs(a);
    };
    {
      let a, i = (p) => {
        let u = c("mat").hidden;
        c("mat").hidden = !u;
        for (let g of ["bmat", "bmat2"]) c(g).setAttribute("aria-expanded", u);
        u ? a = p.currentTarget : a?.focus();
      };
      c("bmat").onclick = c("bmat2").onclick = c("mx").onclick = i, c("mrs").onclick = () => {
        T.shuffle.value = 0;
        for (let p in Uo) c(p).put(c(p).def);
        Be === "dark" && Po(), c("hr").live(), sn(), ls();
      }, c("msh").onclick = () => {
        T.shuffle.value = cs(), qt = "", sn();
      }, fs(c("mcp"), c("mc"));
    }
    Ls = () => {
      for (let i in Uo) c(i).put(c(i).def);
      let a = ss();
      if (a) {
        for (let i in Uo) c(i).put(a[i]);
        T.shuffle.value = a.sd, Date.now() - (a.at || 0) < 12 * 36e5 && (Oo = true, a.mood !== Be && Po());
      }
      c("mc").value = Na(Hi());
    };
    let Gi = new l.Raycaster(), ji = new l.Vector2();
    Io = (a) => {
      let i = (a.clientX - lt.left) / lt.width, p = (a.clientY - lt.top) / lt.height;
      if (i < 0 || i > 1 || p < 0 || p > 1) return null;
      ji.set(i * 2 - 1, 1 - p * 2), Gi.setFromCamera(ji, O);
      let u = Gi.intersectObjects(ye, false)[0], g = u?.object, d = u?.object.userData.hit.startsWith("tape:");
      for (; g && !g.userData.parts; ) g = g.parent;
      return u ? { h: u.object.userData.hit, p: u.point, id: d ? "rack" : g?.userData.id } : null;
    };
    let Bi = { spk: [M("speaker"), 1.12, 1.12, 0.05], charm: [F, 0.18, 0.75, 0, -0.06, -0.7], dial: [M("timeline"), 0.33, 0.5, 0.05], handle: [q("rack", "handle"), 0.82, 0.23, -0.52, 0, 1.96] };
    for (let a in T.stickers) {
      let [i, p] = T.stickers[a].userData.box;
      Bi["stk:" + a] = [T.stickers[a], i / 2, p / 2, 0.01];
    }
    gn = (a) => {
      let [i, p, u, g, d = 0, L = 0] = Bi[a], h = [[-p, -u], [p, -u], [-p, u], [p, u]].map(([Y, ne]) => Oa(i.localToWorld(r(d + Y, L + ne, g)))), P = h.map((Y) => Y[0]), $ = h.map((Y) => Y[1]);
      return [Math.min(...P), Math.min(...$), Math.max(...P), Math.max(...$)];
    }, nn = Object.keys(T.stickers).map((a) => {
      let i = T.stickers[a];
      return { k: a, o: i, a: i.rotation.z, z: i.position.z, x: 0, v: 0 };
    });
    for (let a of ["handle", "charm", "dial", "spk", "stk:music", "stk:films", "stk:name", "stk:facts"]) {
      let i = se("button", "sp");
      if (i.type = "button", i.setAttribute("aria-label", br[a]), a === "dial") {
        for (let [p, u] of Object.entries({ role: "slider", "aria-orientation": "vertical", "aria-valuemin": 0, "aria-valuemax": We.length - 1, "aria-valuenow": $e, "aria-valuetext": to[We[$e].work].t + ", " + We[$e].y })) i.setAttribute(p, u);
        i.onkeydown = (p) => {
          let u = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[p.key];
          u && (p.preventDefault(), ea($e + u));
        }, i.onclick = Wi;
      } else i.onclick = () => {
        Kt(a), v.k === a && (v.pin = 1, (v.el.querySelector(".cb a,.cb button") || c("cx")).focus({ preventScroll: true }));
      };
      i.onfocus = () => {
        va[a] && !fi && i.matches(":focus-visible") && v.k !== a && (a === "dial" ? ea($e) : Zt(a));
      }, i.onblur = () => setTimeout(() => {
        v.k !== a || document.activeElement === i || (v.el.contains(document.activeElement) ? v.pin = 1 : v.pin || yt());
      }), Ro[a] = i, c("spots").append(i);
    }
    let Fn = oe.children.find((a) => a.isDirectionalLight && a.castShadow), xo = new l.Color(), io = new l.Color(), $i = new l.Color(), In = r(), Sa = () => !Xe || Xe.t < 0 ? 0 : Jo(0, 0.5, Xe.t) * (1 - Jo(3.6, 6.2, Xe.t)), Yi = 0, La = 0;
    function Fr(a) {
      let i = Math.floor(bn() * 12) + Be;
      if (i !== cn) {
        let d = rr(), L = Ss(d), h = !cn;
        cn = i, io.set(L.color), In.set(...L.pos), wa.light = ja(d), h && !b && (xo.copy(io), Fn.position.copy(In), Gt = "");
      }
      let p = I ? 1 : 1 - Math.exp(-a * 3), u = Math.abs(xo.r - io.r) + Math.abs(xo.g - io.g) + Math.abs(xo.b - io.b) > 2e-3 || Fn.position.distanceTo(In) > 0.01;
      u && (xo.lerp(io, p), Fn.position.lerp(In, p), Gt = "", Yi++);
      let g = Sa();
      (g || La || u) && (g && $i.set(jo[Xe.k]).lerp(io, 0.12), Fn.color.copy(xo).lerp($i, g * 0.8)), La = g, !Oo && Vt.mood === Be && Se > (b ? 3 : 4.2) && ie >= xt && (Ms || Mt !== null) && Ts(bn()) !== (Be === "dark") && Po(1);
    }
    function Ir(a) {
      let i = An(), p = T.face.uni;
      if (i !== Ns) {
        Ns = i;
        let d = v.k === "spk" && v.el.querySelector(".cb:not(.out) .ct");
        d && (d.textContent = i);
      }
      if (!ri && !I && C === "idle" && !_ && Se > 3.6) {
        (ve || v.k) && (ri = 1);
        let d = vt;
        vt += a;
        let L = (h) => d < h && vt >= h;
        Ua = vt < 0.9 ? Math.floor(vt / 0.13) : -1, L(0.95) && T.nudge(1.5), nn.forEach((h, P) => {
          L(1.15 + P * 0.14) && (h.v += 6);
        }), vt > 11 && (vt = 0);
      } else Ua = -1, vt = 0;
      Nr(a), Rr(a);
      let u = !_ && !qo && v.k !== "dial" && po <= 0 && C === "idle" && (!b || Ot);
      if (po > 0 ? (po -= a, po <= 0 && ct(Ii())) : C === "make" ? ct(ot ? I ? [...ot].slice(0, 3).join("").toUpperCase() : " " : "?") : !_ && !qo && v.k !== "dial" && ct(Fi()), u && !I && Se > 5) if (Ve < 0) {
        if (jt += a, jt > 9) {
          jt = 0, Ve = 0, Wo = (Wo + 1) % Lo.tracks.length;
          let [d, L] = Lo.tracks[Wo];
          T.face.strip(d + "  " + L), v.k === "spk" && Zt("spk");
        }
      } else Ve += a * 0.62, Ve > p.span.value + 1.05 && (Ve = -1);
      else C !== "make" && (Ve = -1, jt = Math.min(jt, 5));
      p.m.value = Ve >= 0 ? Math.min(1, p.m.value + a * 4) : Math.max(0, p.m.value - a * 4), p.q.value = Ve >= 0 ? Math.floor(Ve * 31) / 31 - 1 : p.q.value;
      for (let d of nn) {
        let L = ve === "stk:" + d.k || v.k === "stk:" + d.k ? 0.55 : 0;
        I ? d.x = L : (d.v += ((L - d.x) * 190 - d.v * 11) * a, d.x += d.v * a);
        let h = j(d.x, -0.1, 1.5), P = Math.max(0, h);
        d.o.rotation.z = d.a + h * 0.07, d.o.rotation.x = -P * 0.16, d.o.position.z = d.z + P * 0.075, d.o.scale.setScalar(1 + h * 0.06);
      }
      v.k && Dl();
      let g = Se > 2.2 && C !== "about" && C !== "apart" && C !== "make";
      for (let d in Ro) {
        let L = Ro[d], h = g ? gn(d) : null, P = h && (h[0] + h[2]) / 2, $ = h && (h[1] + h[3]) / 2, Y = h && P > ee.left && P < ee.right && $ > ee.top && $ < ee.bottom, ne = Y ? h.map(Math.round).join() : "";
        L.z !== ne && (L.z = ne, L.style.display = Y ? "" : "none", Y && Object.assign(L.style, { left: Math.round(h[0]) + "px", top: Math.round(h[1]) + "px", width: Math.round(h[2] - h[0]) + "px", height: Math.round(h[3] - h[1]) + "px" }));
      }
    }
    let zn = 0, Re = 0, so = 0, Mo = 0, On = {}, $l = /* @__PURE__ */ new Map(), Yl = r(), dt = c("aw"), ze = null, pt = 0, ht = 0, To = 0, Vl = 0, zr = new l.Quaternion(), Vi = new l.Euler(), Or = r(), Wr = r();
    function Rr(a) {
      let i = C === "make" && Se > 0.4, p = pt;
      if (pt = I ? +i : j(pt + (i ? a / 0.7 : -a / 0.4)), !pt) {
        ze && (ze.visible = false);
        return;
      }
      if (!ze) {
        ze = J(Yt, 6, 0, ot || "You");
        let u = /* @__PURE__ */ new Set();
        ze.traverse((g) => {
          let d = g.material;
          d && (d.map || d.customProgramCacheKey().endsWith("tint")) && u.add(d), g.castShadow = false;
        }), N(ze, [ze, ...ze.hubs, ...ze.packs], u), oe.add(ze), Tt = 1;
      }
      if (ze.visible = true, Tt === 2 && p === 1 && !I ? To || (To = 1) : Tt && !To && (ze.print(Yt, ot || "You"), Tt = 0), To) {
        let u = ht;
        ht = Math.min(1, ht + a / 0.7), u < 0.25 && ht >= 0.25 && (ze.print(Yt, ot || "You"), Tt = 0), ht === 1 && (ht = To = 0);
      }
      !I && ot ? Ve < 0 ? (jt += a, jt > 1 && (jt = 0, Ve = 0, T.face.strip(ot))) : (Ve += a * 0.62, Ve > T.face.uni.span.value + 1.05 && (Ve = -1)) : Ve = -1;
    }
    let Aa = (a, i, p, u, g, d = 1) => {
      let L = 1 - (1 - pt) ** 3, h = (_e, Me, f) => r(_e / a * 2 - 1, 1 - Me / i * 2, f).unproject(O), P = Or.copy(h(p, u + (1 - L) * i * 0.75, 0.5)).sub(O.position).normalize(), $ = Wr.set(0, 0, -1).applyQuaternion(O.quaternion), Y = O.position.length() * 0.62, ne = (_e, Me) => {
        let f = h(_e, Me, 0.5).sub(O.position).normalize();
        return f.multiplyScalar(Y / f.dot($)).add(O.position);
      };
      ze.position.copy(P.multiplyScalar(Y / P.dot($)).add(O.position)), ze.scale.setScalar(ne(p, u).distanceTo(ne(p + g, u)) / 1.56);
      let be = (1 - L) * -2.4 + Dr(ht) * 2 * Je;
      Vi.set((-0.13 + Ue.y * 0.1) * d, (-0.24 + Ue.x * 0.28) * d + be, 0.05 * d), ze.quaternion.copy(O.quaternion).multiply(zr.setFromEuler(Vi));
    }, Dr = (a) => a * a * (3 - 2 * a);
    vr = () => {
      if (!ze) return null;
      let a = 1080, i = 1350, p = z.getSize(new l.Vector2()), u = z.getPixelRatio(), g = O.clone(), d = document.createElement("canvas"), L = pt, h = ht, P = [fe.a, fe.b, fe.g].map((ne) => ne.value.clone()), $ = fe.t.value;
      Tt && (ze.print(Yt, ot || "You"), Tt = 0), ht = To = 0, pt = 1, d.width = a, d.height = i, z.setPixelRatio(1), z.setSize(a, i, false);
      for (let ne of [fe.a, fe.b, fe.g]) ne.value.set(jo[Yt]);
      fe.t.value = 99, Nn(O, { x: -0.55, y: 1.72, z: 0, a: 0.42, e: 0.13, o: 0.06, w: 0, h: 7.1, lens: Xi * 1.2 }, a, i), O.updateMatrixWorld(), Aa(a, i, a * 0.5, i * 0.7, a * 0.74, 0.8), ze.updateMatrixWorld(true), z.shadowMap.needsUpdate = true, z.setScissorTest(false), z.setViewport(0, 0, a, i), z.clear(), z.render(oe, O);
      let Y = d.getContext("2d");
      return Y.drawImage(ke, 0, 0, a, i), Y.fillStyle = ba[Yt] ? "#f8f7f3" : "#17171a", Y.font = '500 34px Geist,"Geist Fallback",sans-serif', Y.textBaseline = "alphabetic", Y.fillText("ZYT 08", 56, 84), Y.textAlign = "right", Y.fillText("07G", a - 56, 84), pt = L, ht = h, [fe.a, fe.b, fe.g].forEach((ne, be) => ne.value.copy(P[be])), fe.t.value = $, O.copy(g), z.setPixelRatio(u), z.setSize(p.x, p.y, false), qt = Gt = "", d;
    };
    function Nr(a) {
      b && Rt && !Re && zn < 2 && (zn += a);
      let i = Object.values(It), p = C === "apart" && i.every((Y) => Y.u === 0) && !rt, u = Re;
      Re = I ? +p : j(Re + (p ? a / 2.1 : -a / 1.35)), u === 0 && Re > 0 && W.click(0.5, 300), u > 0 && !Re && W.click(0.45, 240);
      let g = C === "apart" && Re > 0.6;
      re.classList.toggle("apd", g), g && zt && !di && !I && Re === 1 && (ui += a, ui > 3.8 && vo(ft + 1));
      let d = g ? zt ? Vn[ft][0] : go : null, L = 0;
      for (let Y of Le) {
        let ne = Y.userData.id, be = ne === d ? 1 : 0, _e = On[ne] || 0, Me = I || Math.abs(be - _e) < 2e-3 ? be : _e + (be - _e) * (1 - Math.exp(-a * 8));
        Me !== _e && (L = 1), On[ne] = Me;
      }
      let h = Math.max(da, ve === "handle" ? 0.4 : 0, vt > 1.7 && vt < 2.1 || zn > 0.9 && zn < 1.35 ? 0.5 : 0), P = I ? h : Mo + (h - Mo) * (1 - Math.exp(-a * 14)), $ = Math.abs(P - Mo) > 1e-4;
      Mo = P, (Re !== u || L || $ || Re > 0 && !so) && (so = ys(Le, Re, { tall: b, near: On, lift: Mo })), Re || (so = 0), T.tubeG.position.x = so * (b ? 0 : 0.05), b || mo.forEach((Y) => {
        let ne = g && go === Y.dataset.m;
        Y.on !== ne && (Y.on = ne, Y.classList.toggle("hi", ne));
      }), c("ap").classList.toggle("any", g && !b && !!go);
    }
    function Hr() {
      if (!(C === "apart" && Re > 0.2)) {
        dt.z && (dt.z = "", dt.replaceChildren());
        return;
      }
      if (!dt.firstChild) for (let u of mo) {
        let g = document.createElementNS("http://www.w3.org/2000/svg", "path"), d = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        d.setAttribute("r", 2.5), dt.append(g, d);
      }
      let i = Le.map((u) => {
        let g = u.userData.id, [d, L] = Oa(u.localToWorld(r(...bs[g])));
        return { id: g, x: d, y: L };
      }), p = i.map((u) => [u.x, u.y].map(Math.round)).join() + innerWidth + ce + (zt ? ft : "");
      p !== dt.z && (dt.z = p, mo.forEach((u, g) => {
        let d = i.find((ne) => ne.id === u.dataset.m);
        if (b) {
          let ne = dt.children, be = g === ft;
          ne[g * 2].setAttribute("d", be ? `M${d.x} ${Qe - 2}V${d.y}` : ""), ne[g * 2 + 1].setAttribute("cx", be ? d.x : -9), ne[g * 2 + 1].setAttribute("cy", d.y);
          return;
        }
        if (zt && g !== ft) {
          dt.children[g * 2].setAttribute("d", ""), dt.children[g * 2 + 1].setAttribute("cx", -9);
          return;
        }
        let L = u.getBoundingClientRect(), h = L.left < innerWidth / 3, P = h ? L.right + 10 : L.left - 10, $ = L.top + 9, Y = dt.children;
        Y[g * 2].setAttribute("d", (u.dataset.m === "timeline" && !zt ? `M${L.left + 6} ${L.bottom + 8}` : `M${P} ${$}H${h ? P + 18 : P - 18}`) + `L${d.x.toFixed(1)} ${d.y.toFixed(1)}`), Y[g * 2 + 1].setAttribute("cx", d.x), Y[g * 2 + 1].setAttribute("cy", d.y);
      }));
    }
    let Ui = (a) => (a - 2021) / 5 * 0.74 - 0.37;
    la = (a) => {
      let i = M("timeline").worldToLocal(a.clone()), p = 2021 + (i.y + 0.37) / 0.74 * 5, u = 0;
      We.forEach((g, d) => {
        Math.abs(g.at - p) < Math.abs(We[u].at - p) && (u = d);
      }), ea(u);
    };
    let Gr = Math.tan(13 * Je / 180), Xi = 18 / 150, Wn = (a, i) => Xi * Math.min(1, i / Math.max(1, a)), Rn = () => {
      if (C === "apart" && b) return Ha(true);
      if (C === "make" && b) return { x: 0.9, y: 2, z: 0, a: 0.12, e: 0.13, o: 0, w: 4.2, h: 4.6 };
      if (Ot && b && C === "idle" && Se > 1.5) return { x: 1.62, y: 1.75, z: 0, a: -0.2, e: 0.13, o: -0.03, w: 3, h: 4.8 };
      if (de() && b) {
        let a = innerWidth, i = Qe || Yo.work[0] * ce, p = Math.min(a / 3.35, i / 1.98);
        return { x: -3.008 + (a / 2 - 20) / p, y: 1.07, z: 0, a: 0, e: 0.04, o: 0, w: 0, h: i / p };
      }
      return de() ? { x: -1.32 + Pt * 0.1, y: 1.78, z: 0, a: 0.34 - Pt * 0.42, e: 0.13 + Pt * 0.05, o: 0.05 - Pt * 0.05, w: 3.3, h: 3.7 - Pt * 0.25 } : C === "about" ? { x: b ? -1.35 : -0.95, y: 1.6, z: 1.3, a: 0.36 - dr * 0.14, e: 0.15, o: 0.04, w: b ? 3.2 : 3.9, h: 3.5 } : b ? { x: -1.72, y: 2.25, z: 0, a: 0.46, e: 0.18, o: 0.05, w: 3.25, h: 4.3 } : Fe.some(en) && v.k !== "dial" ? { x: -0.5, y: 2.12, z: 0, a: 0.5, e: 0.18, o: 0.065, w: 4.6, h: 4.35 } : { x: -0.37, y: 2.16, z: 0, a: 0.47, e: 0.18, o: 0.07, w: 4.85, h: 4.6 };
    }, Ki = { deck: 0.1, dial: 0.62, timeline: 0.74, keys: 0.86, sink: 0.98, speaker: 1.16, rack: 1.36, top: 1.6 }, jr = { deck: [0, 0, 1.2], speaker: [2.6, 0, 0], rack: [0, 1.5, 0], top: [0, 1.3, 0] }, _i = 0.5, Br = 1.86, So = 2.95, ro = { x: 0, y: 1.98, z: 0, a: 0.34, e: 0.16, o: 0, f: -0.2, w: 9.2, h: 6.3, lens: 0.2309 }, Ea = false, Ca = 0, wt = null;
    wi = () => wt && !b ? ns(Rn()).ax - wt.ax : 0;
    let qa = (a) => a < 0.5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2, Pa = () => ie < xt, $r = () => qa(j((ie - So) / (xt - So))), Yr = (a, i, p, u, g, d) => {
      a.visible = i > 0;
      let L = 1 - Math.pow(j(i / _i), 2.6), h = j(i / 0.2), P = a.visible ? Oe(0.55, 1, 1 - (1 - h) ** 3) : 1;
      a.scale.setScalar(P), a.position.set(u + p[0] * L, g + p[1] * L, d + p[2] * L);
    }, Vr = (a) => {
      let i = ie;
      ie = Math.min(xt, ie + a * (ie < So ? Qa : Math.min(Qa, 1.5)));
      let p = (g) => i < g && ie >= g, u = ie >= xt;
      for (let g of Le) {
        let d = g.userData, L = u ? 9 : ie - Ki[d.id];
        Yr(g, L, jr[d.id] || [0, 0, 2.2], d.x, d.y, d.z), p(Ki[d.id] + _i) && (Ca += d.id === "speaker" ? -0.05 : 0.022, (d.id === "rack" || d.id === "speaker") && T.nudge(0.8));
      }
      {
        let g = Le.find((d) => d.userData.id === "speaker");
        T.tubeG.visible = g.visible, T.tubeG.position.x = g.position.x - g.userData.x;
      }
      Ca *= Math.exp(-a * 11), Ce.position.x = u ? 0 : Ca, tt = u ? 0 : ie < So ? -2 * Je - 2.5 * Math.pow(1 - j((ie - 0.1) / 2.1), 3) : -2 * Je * (1 - qa(j((ie - So) / (xt - So - 0.12)))), Kn = 0, ie >= Do && Se < 2.2 ? Se = 2.2 : ie < Do && (Se = 0);
    }, Ur = (a, i) => {
      let p = ie - Br - (5 - i) * 0.075;
      a.g.visible = p > 0, a.g.position.z += 2.1 * (1 - Math.pow(j(p / 0.34), 2.2));
    }, Fa = 2026, De = null, Ji = r(-1.6, -0.2, 0.5), Xr = r(), Et = 0.27, Ct = 0.74, Ia = 0.86, za = 0.98, Kr = et.x, Qi = et.y + 0.06, Zi = -0.02, _r = (a) => {
      let i = a.u, p = a.g, u = -0.505 + a.h * 0.2, g = a.y, d, L = Je / 2;
      if (i <= Et) {
        let h = i / Et;
        d = Oe(u, Ia, h * h * (1.6 - 0.6 * h));
      } else if (i >= Ct) {
        let h = 1 - (i - Ct) / (1 - Ct);
        g = Qi, L = 0, d = Zi + za * h * h * (1.6 - 0.6 * h);
      } else {
        let h = (i - Et) / (Ct - Et), P = h * h, $ = P * h, Y = Ct - Et;
        d = Ia * (2 * $ - 3 * P + 1) + 1.4 * (Ia - u) / Et * Y * 0.5 * ($ - 2 * P + h) + (Zi + za) * (3 * P - 2 * $) - 1.4 * za / (1 - Ct) * Y * 0.5 * ($ - P), g = Oe(a.y, Qi, Jo(0.02, 0.98, h)), L = Je / 2 * (1 - Jo(0.08, 0.92, h));
      }
      p.position.set(Kr, g, d), p.rotation.set(L, a.f * Je, 0);
    }, Oa = (a) => {
      let i = a.clone().project(O);
      return [lt.left + (i.x + 1) / 2 * lt.width, lt.top + (1 - i.y) / 2 * lt.height];
    }, Jr = new l.Color("#8b9297"), es = new l.Color(), Qr = ["#ffffff", "#ffffff", "#ffffff", y, y], ts = "", qt = "", Gt = "", os = () => {
      let a = innerWidth, i = ce, p = 176 + 0.278 * a + j((780 - i) * 0.45, 0, 54), u = Math.min(a - p, 431 + 0.3 * a);
      return { W: a, H: i, t: j(0.081 * i, 34, 84), b: i - (i <= 660 ? 58 : 76) - j(0.03 * i, 8, 34), l: p + j(0.04 * a, 36, 84), w: u + j(0.034 * a, 30, 72) };
    }, Zr = { u: [-2.2, 4.2, -0.45], d: [-2.72, 0.02, 0.12], s: [-3.02, 1.7, 0.25], r: [2.15, 0.44, 0.3], e: [-0.6, 1.2, 1.3] }, el = { u: [-1, 3.43, 1.46], d: [-2.6, 0.02, 1.3], s: [-2.93, 1.2, 1.46], e: [-0.36, 1.4, 1.55] }, Dn = new l.PerspectiveCamera(26, 1, 1, 90), Wa = r(), Nn = (a, i, p, u, g = 0, d = 0) => {
      let L = i.lens || Gr, h = Math.max(i.h, i.w / (p / u)) / 2 / L;
      a.fov = Math.atan(L) * 360 / Je;
      let P = i.a + g, $ = j(i.e + d, 0.03, 1);
      a.aspect = p / u, a.position.set(i.x + Math.sin(P) * Math.cos($) * h, i.y + Math.sin($) * h, i.z + Math.cos(P) * Math.cos($) * h), a.up.set(Math.sin(i.o), Math.cos(i.o), 0).applyAxisAngle(r(0, 1, 0), P), a.lookAt(i.x, i.y, i.z), a.clearViewOffset(), a.updateProjectionMatrix(), a.updateMatrixWorld();
    }, Hn = (a, i, p, u, g, d) => (Wa.set(u, g, d).project(a), [(Wa.x + 1) / 2 * i, (1 - Wa.y) / 2 * p]), ns = (a) => {
      let i = os(), { W: p, H: u } = i, g = C === "about", d = g ? el : Zr, L = g ? Math.min(p*.64,955)+j(.034*p,30,72) : de() ? i.w : i.l;
      a = { ...a, w: 0, lens: Wn(p, u) };
      let h = a.a, P = (Me) => Hn(Dn, p, u, ...d[Me]), $, Y, ne, be = 1;
      for (let Me = 0; Me < 7; Me++) if (a.lens = Wn(p, u) * be, Nn(Dn, a, p, u), $ = P("u"), Y = P("d"), ne = P("s"), be = (i.b - i.t) / (Y[1] - $[1]), d.r && !de()) {
        let f = (p - L - 12) / (P("r")[0] - ne[0]);
        Me < 6 && (a.a = j(a.a + (be / f - 1) * 0.9, h, h + tl)), be = Math.min(be, f);
      } else d.e && Me > 1 && (be = Math.min(be, (p - L - 12) / (Hn(Dn, p, u, ...d.e)[0] - ne[0])));
      let _e = (Hn(Dn, p, u, d.s[0] + 1, d.s[1], d.s[2])[0] - ne[0]) * be;
      a.ax = L - (v.k && v.lean || 0) * _e, a.at = i.b - be * (Y[1] - $[1]), a.ab = i.b;
      for (let Me of "uds") d[Me].forEach((f, Z) => a[Me + Z] = f);
      return a;
    }, as = "", tl = 0.3, Gn = (a, i, p) => Math.max(a.h, a.w * p / i), ol = (a) => {
      let i = innerWidth, p = (Ot && C === "idle" ? yr : Yo[C][0]) * ce;
      return { ...a, D: Gn(a, i, p) / 2 / Wn(i, p) };
    };
    $s = (a) => {
      if (!v.k || te || C !== "idle") return a;
      let i = v.el.offsetTop - 20, p = Rn(), u = v.k === "charm" ? 2.62 : v.k === "dial" && !Ot ? 3.3 : 0.5, g = a;
      for (let d = 0; d < 24; d++) g = Math.min(a, i + u * g / Gn(p, innerWidth, g));
      return Math.round(g);
    };
    let ue = null;
    function nl(a) {
      let i = (p) => Math.abs(wt[p] - a[p]) < 0.03;
      if (ue && (sa || ue.at !== C + Ot || performance.now() - ue.t >= fa) && (ue.over = true), sa && (sa = false, !I && !window.MANUAL && $t < 1 && Math.abs(nt) < 0.01 && ["x", "y", "a", "e", "h", "w"].every(i))) {
        let p = Math.min(hn, Qe), u = Math.max(hn, Qe), g = innerWidth, d = (h) => h / Gn(a, g, h), L = (h) => {
          let P = d(h) / d(p);
          return { transform: `translate(${g / 2 * (1 - P)}px,${h - P * u}px) scale(${P})` };
        };
        ue = { old: ue, first: true, at: C + Ot, t: performance.now(), hb: u, n: d(p), from: L(hn), to: L(Qe) };
      }
      ue?.first ? ee = { ...ee, bottom: ue.hb, height: ue.hb } : ue && !ue.over && (ee = { ...ee, bottom: Qe, height: Qe });
    }
    function al() {
      ue && (ue.first ? (ue.first = false, ue.old?.an?.cancel(), ue.old = null, ke.style.transformOrigin = "0 0", ue.an = ke.animate([ue.from, ue.to], { duration: fa, easing: "cubic-bezier(.32,.72,0,1)", fill: "both" })) : ue.over && (ue.an.cancel(), ue = null));
    }
    function Ra(a, i, p) {
      Se += i;
      let u = (f) => 1 - Math.exp(-i * f);
      Vt.step(i), Ue.x += (Ue.tx - Ue.x) * u(5), Ue.y += (Ue.ty - Ue.y) * u(5), Se > 2.2 && qr();
      let g = { f: de() ? -0.16 : -0.2, ...b ? ol(Rn()) : ns(Rn()) }, d = innerWidth + "x" + ce + b, L = 1;
      (!wt || I || d !== as) && (wt = { ...g }), as = d;
      for (let f in g) wt[f] += (g[f] - wt[f]) * u(3);
      ua(i), ee = b ? { left: 0, top: 0, right: innerWidth, bottom: Bo, width: innerWidth, height: Bo } : c("pn").getBoundingClientRect(), b && nl(g);
      {
        let f = L = Pa() ? $r() : b ? 1 : 1 - so;
        De = {};
        let Z = ro;
        if (!b && so > 0 && !Pa() && (Z = { ...Ha(false, innerWidth, ce, zt), f: -0.2, lens: Wn(innerWidth, ce) }), f < 1 && ie < 2.2) {
          let V = qa(j((ie - 0.4) / 1.75)), we = tt || -2 * Je - 2.5, K = Math.sin(we), me = Math.cos(we);
          Z = { ...ro, x: Oe(et.x * me, ro.x, V), z: Oe(-et.x * K, ro.z, V), y: Oe(et.y, ro.y, V), w: Oe(4.6, ro.w, V), h: Oe(3.1, ro.h, V) };
        }
        for (let V in wt) De[V] = f < 1 && V in Z ? Oe(Z[V], wt[V], f) : wt[V];
        b && (ue?.first && (De.h = ue.hb / ue.n, De.w = 0), De.lens = Gn(De, ee.width, ee.height) / 2 / De.D), f < 1 && (ee = { left: ee.left * f, top: 0, width: Oe(innerWidth, ee.width, f), height: ce });
      }
      lt = b ? ee : { left: 0, top: 0, width: innerWidth, height: ce };
      let h = Pa();
      if ((h || !Ea) && (Vr(i + Ys), Ea = ie >= xt, Ea)) for (let f of Object.values(It)) f.g.visible = true;
      let P = C === "about" ? Je : 0;
      h || (Kn += ((P + nt - tt) * 46 - Kn * 11.5) * i, tt += Kn * i), I && (tt = P), Ce.rotation.y = tt, T.swing(i, tt);
      let $ = Object.values(It);
      Pr(i, $);
      for (let f of $) {
        let Z = Ta(f), V = f.id === _ && !Z ? 1 : 0, we = $.filter((Te) => Te !== f), K = 1;
        V && (f.u === 0 && (Re > 0 || Se < 2.2 && !I || we.some((Te) => Te.u > Et)) ? K = 0 : f.u <= Et && (we.some((Te) => Te.u > 0) || rt < 1) && (K = Et)), Z && Ae && (Ae = false, ct("07"), eo("eject"), W.click(0.3, 900), f.g.sideB());
        let me = Z || !V && f.f > 0, qe = !V && f.u === 1 && rt < 1 ? 1 : me && f.u >= Ct ? Ct : 0;
        if (me && (f.u === Ct || I)) {
          let Te = Z && yo ? 1 : 0;
          f.f = I ? Te : j(f.f + (Te ? 1 : -1) * i / 0.62), f.f = Math.abs(f.f - Te) < 1e-3 ? Te : f.f, f.fe = f.f;
        }
        if (I) f.u = j(V, qe, K), f.vu = 0;
        else {
          f.vu += ((V ? 1 / 1.05 : -1 / 0.78) - f.vu) * u(14);
          let Te = f.u + f.vu * i;
          f.u = j(Te, qe, K), f.u !== Te && (f.vu = 0);
        }
        V && f.u === 1 && ae !== _ && (ae = _, W.click(0.4, 700), T.nudge(0.9)), !V && f.u === 0 && ae === f.id && (ae = null, T.nudge(0.3));
      }
      let Y = _ ? ae !== _ || It[_].u < 1 : $.some((f) => f.u > 0);
      _ && ae === _ && !Y && !Ae && Se > 1 && (Ae = true, eo("play"), Ne || W.play(ae), St(), ct(an() ? "B" : yi(ae)), Xe?.k === ae && (Xe.t = 0)), Xe?.t >= 0 && (Xe.t += i) > 6.4 && (Xe = null), Ae ? kn(an() ? "b" : ae) : ae && ae === _ && Ta(It[ae]) && kn(ae), Fr(i), Bt += ((Ae && !Ne ? W.level(a) : 0) - Bt) * u(Bt > 0.4 ? 14 : 20), fe.t.value = Math.min(9, fe.t.value + i * (2.2 + fe.t.value * 4)), fe.f.value = b ? 1 : 0, Pi(i), b && (fe.t.value = 99, fe.g.value.setRGB(...Eo));
      let ne = $.every((f) => f.u === 0 || f.u === 1);
      for (let f of $) {
        if (f.h += (((en(f.id) || Ua === f.i) && ne ? 1 : 0) - f.h) * u(12), _r(f), f.g.rotation.y = Je * (f.f * f.f * (3 - 2 * f.f)), so > 0) {
          let [Z, V, we] = ws(f.i, Re, b);
          f.g.position.x += Z, f.g.position.y += V, f.g.position.z += we;
        }
        h && Ur(f, f.i), T.lampR[f.i].color.set(f.u > 0 ? y : "#3a3c40");
      }
      {
        let f = T.face.uni;
        f.k.value = I ? 1.05 : Math.min(1.05, f.k.value + i / 0.55), f.l.value = Bt, f.t.value = a;
      }
      {
        let f = ae && It[ae].u === 1;
        es.copy(f ? new l.Color(T.GLOW[ae]) : Jr), T.deckGlow.color.lerp(es, u(8)), T.deckGlow.emissive.copy(T.deckGlow.color), T.deckGlow.emissiveIntensity += ((f ? 0.5 + Bt * 0.9 + Sa() * 1.1 : 0.12) - T.deckGlow.emissiveIntensity) * u(10), T.vu.forEach((Z, V) => Z.material.color.set(!W.mute && (Oi === "vol" && po > 0 ? W.vol * 5 > V + 0.05 : Ae && !Ne ? Bt * 5.2 > V + 0.2 : V < 1) ? Qr[V] : "#3a3c40"));
      }
      At += ((Ae && !Ne ? 1 : 0) - At) * u(10), ao.emissiveIntensity = At * 0.42, ao.color.lerpColors(He, Cn, At), Ge.material.uniforms.k.value = At;
      for (let f of oa) {
        let Z = f.dn > 0 || H?.h === "key:" + f.h && C !== "apart", V = f.h === "play" && Ae && !Ne || f.h === "sound" && !W.mute, we = Z ? -f.d : V ? -f.d * 0.55 : ve === "key:" + f.h ? -4e-3 : 0;
        f.dn -= i;
        for (let me = 0; me < 4; me++) {
          let qe = i / 4, Te = we < f.x ? 1500 : 620;
          f.v += ((we - f.x) * Te - f.v * (we < f.x ? 70 : 32)) * qe, f.x = j(f.x + f.v * qe, -f.d, 6e-3), f.x === -f.d && (f.v = 0);
        }
        f.o.forEach((me, qe) => me.position[f.ax] = f.p0[qe] + f.x);
        let K = 1 - 0.42 * j(-f.x / f.d, 0, 1);
        for (let me of f.ms) me.m.color.copy(me.c).multiplyScalar(K);
        f.h === "play" && S[1].material.color.multiplyScalar(1 - 0.3 * j((-f.x / f.d - 0.55) / 0.45, 0, 1));
      }
      R.rotation.z += (2.3 - W.tone * 4.6 - R.rotation.z) * u(16), D.rotation.x += (-W.vol * 4 - D.rotation.x) * u(16);
      let be = v.k === "dial" ? We[$e].at : ae && _ === ae ? _a(ae) : qo ? _a(qo) : 2026;
      c("list").classList.toggle("any", Fe.some(en)), Fa += (be - Fa) * u(7), T.needle.position.y = Ui(I ? be : Fa), Ir(i);
      {
        let f = b ? ee.width : innerWidth, Z = b ? Math.max(1, ee.height) : ce, V = 1, we = 0, K = 0;
        if (!b && De.ab) {
          Nn(O, De, f, Z);
          let me = (lo) => Hn(O, f, Z, De[lo + 0], De[lo + 1], De[lo + 2]), qe = me("u"), Te = me("d"), jn = me("s"), Ko = (lo, il) => Oe(lo, il, L), Bn = Ko(qe[1], De.at), kt = Ko(Te[1], De.ab);
          V = (kt - Bn) / (Te[1] - qe[1]), we = Ko(jn[0], De.ax) - V * jn[0], K = kt - V * Te[1];
        }
        {
          let me = b && de() ? 0 : 1;
          Nn(O, De, f, Z, Ue.x * 0.06 * me, Ue.y * 0.03 * me);
        }
        b ? O.setViewOffset(ee.width, ee.height, 0, (1 - Xr.set(Ji.x, De.f, Ji.z).project(O).y) / 2 * ee.height - ee.height, ee.width, ee.height) : O.setViewOffset(f * V, Z * V, -we, -K, f, Z);
      }
      let _e = I ? 0 : ln * u(9);
      ln -= I ? ln : _e, Pt += ((de() ? yn : 0) - Pt) * (I ? 1 : u(7)), Ce.updateMatrixWorld(true);
      for (let f of $) {
        let Z = f.id, V = Z === ae && Ae && !Ne && !I ? 1 : 0;
        if (f.g.hubs.forEach((we, K) => {
          we.rotation.z -= i * (2.2 + K) * V * (1 + 9 * Sa()) + (Z === ae ? _e * (1 + K * 0.4) : 0), f.g.packs[K].rotation.z = we.rotation.z;
        }), Z === ae && f.g.wound(Pt), Se > 2.2 || I) {
          let we = "0,0,0,0";
          if (f.u === 0 && C === "idle") {
            let K = [[-0.75, -0.12], [0.75, -0.12], [-0.75, 0.12], [0.75, 0.12]].map(([kt, lo]) => Oa(f.g.localToWorld(r(kt, 0.48, lo)))), me = K.map((kt) => kt[0]), qe = K.map((kt) => kt[1]), Te = Math.max(ee.left, Math.min(...me)), jn = Math.min(ee.right, Math.max(...me)), Ko = (Math.min(...qe) + Math.max(...qe)) / 2, Bn = Math.abs(K[0][1] - K[2][1]) + 3;
            we = [Te, Ko - Bn / 2, jn - Te, Bn].map((kt) => Math.max(0, Math.round(kt))).join();
          }
          if (f.bz !== we) {
            f.bz = we;
            let K = we.split(",");
            Object.assign(f.b.style, { left: K[0] + "px", top: K[1] + "px", width: K[2] + "px", height: K[3] + "px", display: +K[2] ? "" : "none" });
          }
        }
        f.b.setAttribute("aria-pressed", Z === _), f.on !== en(Z) && (f.on = en(Z), c("list").children[f.i].classList.toggle("hot", f.on));
      }
      if (pt) if (b) Aa(ee.width, ee.height, ee.width * 0.5, ee.height * 0.76, Math.min(ee.width * 0.62, ee.height * 0.6));
      else {
        let f = os().l, Z = innerWidth - f;
        Aa(innerWidth, ce, f + Z * 0.36, ce * 0.62, Math.min(Z * 0.58, ce * 0.74));
      }
      Ni.x.value = Ue.x * 0.35 + tt * 0.8, T.glass.opacity += ((ae ? 0.1 : 0.36) - T.glass.opacity) * (I ? 1 : u(6)), Hr(), X += ((b && (C === "idle" || C === "about") ? A : 0) - X) * (I ? 1 : u(12));
      let Me = b ? Math.max(0, Math.round(X + Math.min(0, bo))) : 0;
      if (!(ue && !ue.first && !ue.over) && (ue && (qt = ""), !p)) {
        let f = (K) => K.toFixed(4), Z = [...O.matrixWorld.elements, fe.t.value, T.face.uni.k.value].map(f).join() + innerWidth + ce + dn, V = [ie, Re, Mo, ...Object.values(On), tt, F.rotation.x, F.rotation.z, R.rotation.z, D.rotation.x, ...$.map((K) => K.u + K.h + K.f * 3), ...oa.map((K) => K.x), ...nn.map((K) => K.x)].map(f).join(), we = [V, f(Pt), f(_e), ...O.matrixWorld.elements.map(f), ...["left", "top", "width", "height"].map((K) => Math.round(ee[K])), innerWidth, ce, Me, f(Bt), f(fe.t.value), dn, f(T.face.uni.k.value), T.face.uni.B.value.id, T.face.uni.m.value, T.face.uni.q.value, f(At), C === "make" ? Yt + ot + [pt, ht, Ue.x, Ue.y].map(f) : f(pt), Be, Yi, f(La), f(T.needle.position.y), f(T.glass.opacity), f(T.deckGlow.emissiveIntensity), Ae && !Ne ? a : 0].join();
        if (V !== Gt && (Gt = V, z.shadowMap.needsUpdate = true), we === qt || !window.MANUAL && Z === Ee && V === ts && a - he < 0.031) return;
        if (qt = we, Ee = Z, ts = V, he = a, Me) {
          let K = O.view.offsetY, { width: me, height: qe } = ee;
          O.setViewOffset(me, qe, 0, K, me, qe + Me), B({ left: 0, width: me, bottom: qe + Me, height: qe + Me }), z.render(oe, O), O.setViewOffset(me, qe, 0, K, me, qe);
        } else B(lt), z.render(oe, O);
        ta++, z.setScissorTest(false), z.setViewport(0, 0, innerWidth, ce), al();
      }
    }
    if (Ke(), addEventListener("resize", Ke), ke.addEventListener("webglcontextrestored", () => {
      Vt.reset(), qt = Gt = "";
    }), !window.MANUAL) {
      let a = new l.WebGLRenderTarget(4, 4), i = performance.now();
      z.compile(oe, O), await Ft(), W.warm(), await Ft();
      let p = [];
      for (oe.traverse((h) => {
        h.isMesh && !h.material.transparent && !(h.material.transmission > 0) && p.push(h);
      }), z.setRenderTarget(a), z.compile({ traverse: (h) => p.forEach(h), traverseVisible() {
      } }, O, oe), z.setRenderTarget(null); performance.now() - i < 15e3; ) {
        let h = z.info.programs, P = h.filter(($) => $.isReady()).length;
        if (t(0.6 + 0.28 * P / h.length), P === h.length) break;
        await new Promise(($) => setTimeout($, 16));
      }
      for (let h of z.info.programs) h.getUniforms(), h.getAttributes(), await Ft();
      let u = /* @__PURE__ */ new Set(), g = [], d = [];
      oe.traverse((h) => {
        for (let P of ["map", "bumpMap"]) h.material?.[P] && u.add(h.material[P]);
        h.visible || (h.visible = true, d.push(h)), h.isMesh && h.frustumCulled && (h.frustumCulled = false, g.push(h));
      });
      for (let h of u) z.initTexture(h), await Ft();
      let L = [...Ce.children];
      for (let h = 0; h < 4; h++) L.forEach((P, $) => P.visible = $ % 4 === h), z.shadowMap.needsUpdate = true, z.render(oe, O), t(0.88 + 0.03 * (h + 1)), await Ft();
      L.forEach((h) => h.visible = true);
      for (let h of d) h.visible = false;
      for (let h of g) h.frustumCulled = true;
      a.dispose(), b && !I && await Promise.race([Promise.all(c("still").getAnimations().map((h) => h.finished)).catch(() => {
      }), new Promise((h) => setTimeout(h, 1600))]);
    }
    t(1), !b && !I && +getComputedStyle(e).opacity > 0.05 && await Promise.race([e.animate({ opacity: 0, scale: 1.16 }, { duration: 200, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" }).finished.catch(() => {
    }), new Promise((a) => setTimeout(a, 400))]), e.remove(), !b && !I && (ie = Math.max(ie, 0.08), c("gl").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" })), Ls(), gi = Ra, ua(0), Ra(0, 1e-3);
    let bt = c("hint"), Xo = b && !I ? +getComputedStyle(bt).opacity : 0;
    if (re.classList.remove("pre"), re.classList.add("live"), Xo > 0.6) {
      let a = c("bside").offsetWidth, i = "cubic-bezier(.32,.72,0,1)", p = `inset(0 ${bt.offsetWidth - a}px 0 0 round var(--r))`;
      bt.classList.add("go"), bt.animate([{ opacity: Xo, clipPath: "inset(0 0 0 0 round var(--r))", easing: i }, { opacity: 1, clipPath: p, offset: 0.68 }, { opacity: 1, clipPath: p }], { duration: 560, fill: "forwards" }).finished.then(() => bt.remove(), () => bt.remove()), c("bside").animate([{ opacity: 0 }, {}], { duration: 200, delay: 360, fill: "backwards" });
    } else Xo ? bt.animate([{ opacity: Xo }, { opacity: 0 }], { duration: 140, fill: "forwards" }).finished.then(() => bt.remove(), () => bt.remove()) : bt.remove(), b && !I && c("bside").animate([{ opacity: 0 }, {}], { duration: 300, delay: Xo ? 140 : 0, fill: "backwards" });
    if (hi && oo(pe, {})) {
      let a = Io(hi);
      a && Kt(a.h);
    }
    window.__ = { card: v, hitAt: (a, i) => Io({ clientX: a, clientY: i })?.h, scene: oe, scrub: ea, lamp: Po, tap: Kt, frame: Ra, about: qi, nav: ut, draw: it, get I() {
      return ie;
    }, set I(a) {
      ie = a;
    }, get route() {
      return pe;
    }, get drawn() {
      return te;
    }, get X() {
      return Re;
    }, get sound(){return W.status()}, get s() {
      return { view: C, cur: ae, want: _, playing: Ae, paused: Ne, side:an()?"B":"A", T: Se };
    } };
  }
  const langs=document.querySelectorAll('.lang'),intro=c('home').querySelector('h1'),chinese=intro.innerHTML
  let zh=true
  function language(){
    zh=!zh
    intro.innerHTML=zh?chinese:'Yuantong Zhang<span>Video Director / IP Strategy</span><small>I tell stories about homes and careers,<br>make short films with AI and build creative tools.</small>'
    intro.lang=zh?'zh-CN':'en'
    langs.forEach(btn=>{
      btn.textContent=zh?'EN':'中文'
      btn.setAttribute('aria-label',zh?'首页与目录切换到英文':'Switch homepage and titles to Chinese')
    })
    c('babout').textContent=zh?'个人简历':'Résumé'
    c('contact').textContent=zh?'联系方式':'Contact'
    Ao.tapes.forEach((r,i)=>{
      const title=Mn[r.id]=zh?r.t:r.en
      c('list').children[i].firstChild.textContent=title
      c('h-'+r.id).textContent=title
      c('toc').querySelectorAll('button')[i].firstChild.textContent=title
    })
    readerPosition()
  }
  langs.forEach(btn=>{btn.onclick=language;btn.setAttribute('aria-label','首页与目录切换到英文')})
  c('contact').onclick=()=>{
    if(C!=='about')qi()
    c('about').scrollTop=0
    const contact=c('about').querySelector('.cv-phone')
    contact.focus({preventScroll:true})
    if(!I)contact.animate([{background:'#ffab405c',outline:'2px solid #f98722'},{background:'transparent',outline:'2px solid transparent'}],{duration:1750})
  }
  c('parts').onclick=()=>ut({apart:1})
  c('call').onclick=()=>location.href='tel:+8616619950882'
  const clipSound=c('clip-sound')
  function soundIcon(){Ln(clipSound,W.mute?'Sound off':'Sound on')}
  clipSound.onclick=()=>{ya();soundIcon()}
  const viewer=c('big')
  new MutationObserver(()=>{if(viewer.open){W.duck(true);soundIcon()}else W.duck(false)}).observe(viewer,{attributes:true,attributeFilter:['open']})
  viewer.querySelector('.st').addEventListener('pointerdown',e=>{if(e.target.closest('.zoom'))e.stopImmediatePropagation()},true)

  function zoomFrame(frame,img,event){
    const rect=img.getBoundingClientRect(),ratio=img.naturalWidth/img.naturalHeight
    const w=Math.min(rect.width,rect.height*ratio),h=w/ratio
    const x=event.detail?Math.max(0,Math.min(1,(event.clientX-rect.left-(rect.width-w)/2)/w)):.5
    const y=event.detail?Math.max(0,Math.min(1,(event.clientY-rect.top-(rect.height-h)/2)/h)):.5
    if(frame.classList.toggle('zoom')){
      frame.scrollLeft=frame.scrollWidth*x-frame.clientWidth/2
      frame.scrollTop=frame.scrollHeight*y-frame.clientHeight/2
    }else frame.scrollTo(0,0)
  }

  {
    const view=c('resume-reader'), area=view.querySelector('.cv-scroll')
    const preview=c('about').querySelector('.cv-paper')
    const minus=c('cv-smaller'), plus=c('cv-larger'), fit=c('cv-fit')
    const pdfURL=asset('resume.pdf')
    for(const a of document.querySelectorAll('.cv-download'))a.href=pdfURL
    let page, scale
    const normal=794 // A4 at 96 CSS pixels per inch
    const fitted=()=>Math.min(1160,area.clientWidth-(area.clientWidth>520?36:0))/normal
    // Keep the same point in view through a change in scale, including on touch screens.
    function resize(next,origin){
      const a=area.getBoundingClientRect(),r=page.getBoundingClientRect()
      const anchor=origin||[(a.left+a.width/2-r.left)/r.width,(a.top+a.height/2-r.top)/r.height]
      const low=Math.min(1,fitted())
      scale=Math.min(2.5,Math.max(low,next))
      page.style.width=Math.round(normal*scale)+'px'
      fit.textContent=Math.round(scale*100)+'%'
      minus.disabled=scale<=low+.001
      plus.disabled=scale>=2.5
      area.scrollTo(page.offsetWidth*anchor[0]-area.clientWidth/2,page.offsetHeight*anchor[1]-area.clientHeight/2)
    }
    function enlarge(e){
      if(e.target.closest('a'))return
      if(!page){
        page=preview.cloneNode(true)
        area.append(page)
      }
      const r=preview.getBoundingClientRect()
      const anchor=preview.contains(e.target)?[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]:[0,0]
      view.showModal()
      resize(Math.max(1,Math.min(fitted(),1.35)),anchor)
    }
    preview.addEventListener('click',enlarge)
    c('cv-enlarge').onclick=enlarge
    fit.onclick=()=>resize(fitted())
    minus.onclick=()=>resize(scale/1.25)
    plus.onclick=()=>resize(scale*1.25)
    c('cv-close').onclick=()=>view.close()
    area.addEventListener('click',e=>{if(e.target===area)view.close()})
    view.addEventListener('keydown',e=>{
      e.stopPropagation()
      if(e.ctrlKey||e.metaKey||e.altKey)return
      if(e.key==='+'||e.key==='=')plus.click()
      else if(e.key==='-')minus.click()
      else if(e.key==='0')fit.click()
    })
    addEventListener('hashchange',()=>{if(view.open)view.close()})
  }

  {
    const cuts=JSON.parse(c('cuts-data').textContent)
    const panel=c('cutbook'),video=c('cut-film'),seek=c('cut-seek'),play=c('cut-play')
    let position=-1,tick
    function mark(index){
      if(index===position)return
      const shot=cuts[index]
      position=index
      c('cut-index').textContent=shot.no+' / '+cuts.length
      c('cut-time').textContent=shot.time+'　·　'+(shot.end-shot.start).toFixed(2)+' 秒'
      c('cut-speech').textContent=shot.line
      c('cut-frame').textContent=shot.type
      c('cut-action').textContent=shot.action
      c('cut-choice').textContent=shot.note
      c('cut-prev').disabled=index===0
      c('cut-next').disabled=index===cuts.length-1
      seek.value=index+1
      seek.setAttribute('aria-valuetext','第 '+(index+1)+' 镜')
      seek.style.setProperty('--read',(index/(cuts.length-1)*100)+'%')
    }
    function choose(index){
      if(index<0||index>=cuts.length)return
      video.pause()
      mark(index)
      const s=cuts[index]
      video.currentTime=s.start+(s.end-s.start)*.57
    }
    function follow(){
      if(!panel.open||video.paused)return
      const at=cuts.findIndex(s=>s.end>video.currentTime)
      mark(at<0?cuts.length-1:at)
      tick=requestAnimationFrame(follow)
    }
    function syncVolume(){
      video.muted=W.mute
      video.volume=W.vol
      Ln(c('cut-sound'),W.mute?'Sound off':'Sound on')
    }
    function launch(index){
      panel.showModal()
      panel.scrollTop=0
      No(0)
      W.duck(true)
      if(!video.src)video.src=asset('reset.mp4')
      syncVolume()
      choose(index)
    }
    video.addEventListener('play',()=>{play.textContent='暂停';cancelAnimationFrame(tick);follow()})
    video.addEventListener('pause',()=>{play.textContent='连续播放';cancelAnimationFrame(tick)})
    play.onclick=video.onclick=()=>{
      if(!video.paused){video.pause();return}
      if(video.ended)video.currentTime=0
      else video.currentTime=cuts[position].start
      video.play().catch(()=>{})
    }
    seek.oninput=()=>choose(+seek.value-1)
    c('cut-prev').onclick=()=>choose(position-1)
    c('cut-next').onclick=()=>choose(position+1)
    c('cut-sound').onclick=()=>{ya();syncVolume()}
    c('cut-close').onclick=()=>{video.pause();panel.close()}
    panel.addEventListener('cancel',()=>video.pause())
    panel.addEventListener('close',()=>{video.pause();W.duck(false)})
    panel.addEventListener('keydown',e=>{
      e.stopPropagation()
      if(e.target===seek)return
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault()
        choose(position+(e.key==='ArrowRight'?1:-1))
      }
    })
    document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()})
    addEventListener('popstate',()=>{if(panel.open)panel.close()})
    for(const el of U.querySelectorAll('[data-cut]'))el.onclick=()=>launch(+el.dataset.cut-1)
  }

// A live tour is intentionally mounted only while open. Removing the frame also
// releases its WebGL contexts, audio graph and key listeners on return.
;(()=>{
 const lab=c('s-brand'), modal=c('lab-tour'), host=c('lab-host')
 const status=host.querySelector('[role=status]'),retry=c('lab-retry')
 let resource,controller,session=0
 for(const slider of lab.querySelectorAll('.lab-compare input')){
  const update=()=>{
   const value=slider.valueAsNumber
   const panel=slider.parentElement
   panel.style.setProperty('--split',value+'%')
   const margin=100*(panel.clientWidth>560?75:62)/panel.clientWidth
   panel.classList.toggle('clip-white',value<margin)
   panel.classList.toggle('clip-color',100-value<margin)
   slider.setAttribute('aria-valuetext','白模 '+value+'%，渲染 '+(100-value)+'%')
  }
  slider.addEventListener('input',update)
  slider.addEventListener('keydown',event=>{if(event.key!=='Escape')event.stopPropagation()})
 }
 function stop(){
  controller?.abort();controller=null
  ++session
  host.querySelector('iframe')?.remove()
  if(resource)URL.revokeObjectURL(resource)
  resource=null
 }
 async function mount(){
  stop()
  const current=session
  status.textContent='正在载入《窗前》…'
  retry.hidden=true
  host.classList.remove('ready')
  try{
   // Show a loading state before starting the room download.
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
   if(current!==session||!modal.open)return
   const token=controller=new AbortController()
   const parts=[["tour-00.bin",8388608],["tour-01.bin",8388608],["tour-02.bin",8388608],["tour-03.bin",8388608],["tour-04.bin",8388608],["tour-05.bin",8388608],["tour-06.bin",4347534]], chunks=[]
   let loaded=0, cursor=0
   async function worker(){
    while(cursor<parts.length){
     const i=cursor++, [file,size]=parts[i]
     const response=await fetch(asset(file),{signal:token.signal})
     if(!response.ok)throw Error('Missing tour file')
     const part=await response.blob()
     if(current!==session||!modal.open)return
     if(part.size!==size)throw Error('Incomplete tour file')
     chunks[i]=part;loaded+=part.size
     status.textContent=loaded===54679182?'正在准备《窗前》场景…':'正在载入《窗前》… '+Math.floor(100*loaded/54679182)+'%'
    }
   }
   try{await Promise.all(Array.from({length:3},worker))}catch(e){token.abort();throw e}
   if(current!==session||!modal.open)return
   const stream=new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip'))
   chunks.length=0
   const html=await new Response(stream,{headers:{'Content-Type':'text/html;charset=utf-8'}}).blob()
   if(current!==session||!modal.open)return
   const url=resource=URL.createObjectURL(html)
   const scene=document.createElement('iframe')
   scene.title='窗前 · 全屋交互漫游'
   scene.allow='autoplay; fullscreen'
   scene.onload=()=>{
    if(current!==session||!modal.open)return
    try{
     const page=scene.contentDocument
     if(page){
      const speaker=page.getElementById('spWelcomeAudio')
      if((W.mute||W.vol===0)&&speaker?.getAttribute('aria-pressed')==='true')speaker.click()
      // The tour has its own Escape shortcut for ending the guided camera move.
      page.addEventListener('keydown',e=>{
       if(e.key==='Escape'&&!page.getElementById('spWelcome')?.hidden){e.preventDefault();modal.close()}
      })
     }
    }catch{} // Local development pages can be in a separate file origin.
    host.classList.add('ready')
    status.textContent=''
    scene.focus({preventScroll:true})
   }
   scene.src=url
   host.append(scene)
  }catch(error){
   if(current!==session||!modal.open)return
   status.textContent='全屋漫游暂时无法载入。可以返回观看 8 秒建模演示。'
   retry.hidden=false
  }
 }
 lab.addEventListener('click',event=>{
  const btn=event.target.closest('[data-lab-tour],[data-lab-go]')
  if(!btn)return
  if(btn.hasAttribute('data-lab-tour')){
   if(modal.open)return
   modal.showModal()
   W.duck(true);St()
   mount()
  }else{
   const target=c(btn.dataset.labGo)
   readerShow('brand','b',target)
   target.querySelector('h3').focus({preventScroll:true})
  }
 })
 retry.onclick=mount
 c('lab-leave').onclick=()=>modal.close()
 modal.addEventListener('close',()=>{if(!modal.open){stop();W.duck(false);St()}})
 addEventListener('hashchange',()=>{if(modal.open)modal.close()})
})()

  var labSession=(()=>{
    const root=c('s-brand'),head=root.querySelector('.tapehead')
    const query=selector=>[...root.querySelectorAll(selector)]
    const entries={
      a:['lab-film','lab-voices','lab-avatar','p-brand-window','p-brand-silence'].map(c),
      b:['lab-film-b','lab-voices-b','lab-avatar-b','lab-room','lab-camera'].map(c)
    }
    const nav=query('[data-track]'),headers=query('[data-show]'),takes=query('[data-take]')
    const scenes=query('[data-shot]'),raw=c('lab-raw').querySelector('video')
    const previews=query('#brand-a video')
    const waves={"explain": {"values": [3, 3, 3, 4, 4, 20, 56, 51, 27, 29, 65, 80, 39, 29, 21, 30, 42, 61, 39, 32, 38, 28, 24, 58, 74, 34, 25, 22, 41, 52, 43, 26, 24, 53, 45, 35, 44, 48, 51, 32, 23, 26, 21, 21, 22, 35, 28, 18, 11, 6, 5, 4, 4, 4, 3, 4, 15, 33, 18, 36, 54, 47, 27, 51, 57, 54, 35, 25, 39, 49, 24, 17, 11, 8, 6, 4, 4, 4, 3, 3, 4, 4, 4, 35, 33, 34, 44, 25, 31, 48, 49, 42, 56, 52, 21, 37, 31, 28, 17, 14, 16, 41, 46, 26, 21, 11, 8, 6, 4, 4, 3, 3, 4, 5, 27, 25, 23, 45, 24, 21, 38, 60, 35, 19, 18, 42, 37, 48, 47, 21, 15, 20, 28, 27, 30, 28, 25, 12, 10, 6, 4, 4, 3, 3], "duration": 6.0}, "ask": {"values": [3, 4, 4, 4, 3, 3, 45, 43, 47, 28, 16, 20, 49, 80, 65, 40, 33, 20, 47, 71, 74, 56, 51, 38, 50, 44, 20, 29, 77, 59, 34, 22, 62, 77, 73, 36, 60, 68, 59, 29, 25, 28, 31, 19, 18, 20, 57, 50, 27, 15, 11, 8, 5, 4, 4, 33, 30, 18, 15, 56, 46, 24, 41, 53, 55, 45, 26, 19, 43, 32, 19, 11, 8, 5, 5, 4, 5, 4, 4, 4, 48, 56, 46, 57, 71, 41, 57, 68, 25, 56, 26, 22, 48, 31, 32, 17, 17, 21, 35, 40, 43, 20, 15, 9, 7, 5, 4, 4, 4, 12, 45, 38, 29, 29, 47, 26, 23, 35, 55, 31, 20, 18, 43, 44, 55, 43, 16, 13, 28, 38, 40, 40, 34, 24, 15, 9, 5, 5, 5, 4, 4, 4, 4, 3], "duration": 6.3}, "prime": {"values": [6, 74, 58, 56, 68, 59, 59, 32, 30, 9, 53, 61, 44, 6, 34, 57, 61, 44, 31, 6, 43, 57, 56, 39, 16, 3, 50, 50, 44, 74, 61, 59, 47, 46, 57, 38, 32, 68, 56, 38, 48, 11, 50, 63, 51, 57, 65, 49, 58, 23, 6, 52, 80, 47, 48, 42, 12, 12, 53, 67, 62, 41, 30, 5, 9, 57, 69, 49, 26, 7, 41, 54, 66, 67, 47, 45, 52, 65, 50, 52, 12, 8, 69, 53, 56, 51, 68, 65, 55, 42, 21, 5, 3, 3, 59, 68, 80, 63, 38, 61, 51, 8, 6, 5, 19, 43, 65, 79, 55, 30, 6, 43, 44, 49, 45, 48, 39, 6, 45, 67, 43, 41, 16, 4, 3, 62, 48, 54, 70, 66, 64, 53, 7, 55, 60, 49, 65, 49, 48, 42, 36, 14, 5, 3], "duration": 34.16}},captions=[[0.0, "把质数一个个标在纸上，你会发现"], [3.36, "有的挨得很近，有的却隔了好远"], [6.24, "比如11和13，中间只隔着一个12"], [9.88, "可你从23接着往后数"], [12.08, "一直要数到29，才碰到下一个质数"], [15.32, "现在换个问法"], [16.64, "给你一个很大的数，你能估出"], [19.36, "比它小的质数一共有多少个吗？"], [22.28, "数学家有办法估算"], [24.8, "可估出来的数，跟实际数出来的"], [28.0, "总会有点差别"], [29.6, "这个偏差到底能有多大？"], [31.56, "这才是我们今天想弄明白的问题"]]
    const onLab=()=>de()&&Wt()==='brand'&&!root.hidden
    const activeEntries=()=>entries[U.dataset.face]||entries.a
    const clock=t=>'00:'+String(Math.floor(t)).padStart(2,'0')
    const visible=(el,top,bottom)=>{
      let box=el.getBoundingClientRect()
      return Math.max(0,Math.min(bottom,box.bottom)-Math.max(top,box.top))/Math.max(1,Math.min(box.height,bottom-top))
    }
    let current=0,raf=0,chosen=null,mode='final',manualRaw=null,lock=null
    let speaking=null,animation=0,revision=0
    const sound=new Audio()
    sound.preload='none'
    function render(meter,time){
      const end=waves[meter.key].duration
      let ratio=Math.min(1,Math.max(0,time/end))
      meter.wave.style.setProperty('--progress',(100*ratio).toFixed(3)+'%')
      meter.input.value=time
      const v=clock(time)
      if(meter.reading.textContent!==v){
        meter.reading.textContent=v
        meter.input.setAttribute('aria-valuetext',v+' / '+clock(end))
      }
      if(meter.key==='prime'){
        const line=captions.findLast(row=>row[0]<=time)?.[1]||captions[0][1]
        if(c('lab-line').textContent!==line)c('lab-line').textContent=line
      }
      if(speaking===meter)sound._peak=waves[meter.key].values[Math.min(143,Math.floor(ratio*144))]/80
    }
    function setRecording(meter,name){
      meter.key=name
      const data=waves[name]
      meter.input.max=data.duration
      meter.el.querySelector('.lab-elapsed span').textContent=clock(data.duration)
      const path=data.values.map((h,i)=>'M'+(i*4+.65)+' '+(42-h/2)+'h2.7v'+h+'h-2.7Z').join('')
      meter.wave.querySelectorAll('path').forEach(p=>p.setAttribute('d',path))
      meter.reading.textContent=''
      render(meter,0)
    }
    function makeMeter(id,key,label){
      const el=c(id)
      const meter={el,label,wave:el.querySelector('.lab-wave'),input:el.querySelector('input'),toggle:el.querySelector('button'),reading:el.querySelector('.lab-elapsed b')}
      meter.toggle.onclick=()=>speaking===meter?silence():listen(meter)
      meter.input.oninput=()=>{
        const when=+meter.input.value
        if(speaking===meter)sound.currentTime=when
        render(meter,when)
      }
      setRecording(meter,key)
      return meter
    }
    const sample=makeMeter('lab-sample','explain','试听'),dub=makeMeter('lab-narration','prime','完整配音')
    function silence(){
      if(!speaking)return
      const last=speaking
      ++revision
      speaking=null
      sound.pause()
      cancelAnimationFrame(animation)
      last.el.classList.remove('running')
      last.toggle.setAttribute('aria-label','播放'+last.label)
      W.solo(null)
      schedule()
    }
    function tick(){
      if(!speaking)return
      render(speaking,sound.currentTime)
      animation=requestAnimationFrame(tick)
    }
    function listen(meter){
      silence()
      const id=++revision
      if(Ne)ur()
      if(W.mute)ya()
      let t=+meter.input.value
      if(t>=(waves[meter.key].duration-.04))t=0
      const url=asset('voice-'+meter.key+'.mp3')
      if(sound.getAttribute('src')!==url)sound.src=url
      sound.currentTime=t
      speaking=meter
      W.solo(sound)
      meter.el.classList.add('running')
      meter.toggle.setAttribute('aria-label','暂停'+meter.label)
      sound.onended=()=>{
        if(revision!==id)return
        render(meter,0)
        silence()
      }
      sound.play().catch(()=>{if(revision===id)silence()})
      tick()
      schedule()
    }
    for(const key of takes)key.onclick=()=>{
      silence()
      W.click(.16,640)
      for(const option of takes)option.setAttribute('aria-pressed',key===option)
      setRecording(sample,key.dataset.take)
      listen(sample)
    }
    function show(name,action=false){
      if(mode!==name){
        silence()
        manualRaw=null
        mode=name
        for(const bt of headers){
          const selected=bt.dataset.show===name
          bt.setAttribute('aria-pressed',selected)
          c('lab-'+bt.dataset.show).hidden=!selected
        }
      }
      if(action){
        W.click(.14,750)
        if(name==='dub')listen(dub)
        if(name==='raw'){
          if(Ne)ur()
          manualRaw=true
        }
      }
      update()
    }
    for(const bt of headers)bt.onclick=()=>show(bt.dataset.show,true)
    raw.parentElement.onclick=()=>{
      if(Ne)ur()
      manualRaw=raw.paused
      update()
    }
    const markRaw=()=>{
      raw.parentElement.classList.toggle('running',!raw.paused)
      raw.parentElement.setAttribute('aria-label',(raw.paused?'播放':'暂停')+'原始形象，无声')
    }
    raw.addEventListener('playing',markRaw)
    raw.addEventListener('pause',markRaw)
    for(const frame of scenes)frame.onclick=()=>{
      W.click(.17,880)
      for(const option of scenes){
        option.setAttribute('aria-pressed',frame===option)
        c('lab-shot-'+option.dataset.shot).hidden=frame!==option
      }
    }
    function indicate(index){
      current=index
      for(const [i,button] of nav.entries()){
        if((button.getAttribute('aria-current')==='true')!==(index===i))button.setAttribute('aria-current',index===i)
      }
    }
    function update(){
      raf=0
      if(!onLab())return
      const top=head.getBoundingClientRect().bottom,bottom=Math.min(innerHeight,U.getBoundingClientRect().bottom)
      const items=activeEntries(),line=top+Math.max(0,(bottom-top)*.26)
      let idx=items.findLastIndex(item=>item.getBoundingClientRect().top<=line)
      if(U.scrollTop>3&&U.scrollHeight-U.scrollTop-U.clientHeight<=3)idx=4
      if(lock){
        if(Math.abs(U.scrollTop-lock.y)<3)lock.arrived=true
        else if(lock.arrived||performance.now()>lock.until)lock=null
        if(lock)idx=lock.index
      }
      indicate(Math.max(0,idx))
      if(speaking&&visible(speaking.el,top,bottom)<.15)silence()
      let best=.37
      chosen=null
      if(!yo&&!speaking){
        for(const media of previews){
          if(media.closest('[hidden]')||(I&&media!==raw)||(media===raw&&!(manualRaw??!I)))continue
          const area=visible(media,top,bottom)
          if(area>best||(area===best&&area>.37&&items[current].contains(media))){chosen=media;best=area}
        }
      }
      St()
    }
    function schedule(){
      if(!raf&&onLab())raf=requestAnimationFrame(update)
    }
    function go(index){
      const item=activeEntries()[index]
      W.click(.16,920)
      if(b)it(true)
      requestAnimationFrame(()=>{
        const inset=head.getBoundingClientRect().bottom
        const y=index===0?0:Math.max(0,U.scrollTop+item.getBoundingClientRect().top-inset-18)
        lock={index,y:Math.min(y,U.scrollHeight-U.clientHeight),until:performance.now()+1400}
        indicate(index)
        U.scrollTo({top:y,behavior:I?'instant':'smooth'})
        schedule()
      })
    }
    for(const [index,button] of nav.entries())button.onclick=()=>go(index)
    for(const button of query('[data-lab-return]'))button.onclick=()=>{
      const idx=+button.dataset.labReturn
      if(idx===2)show('final')
      readerShow('brand','a',entries.a[idx])
      entries.a[idx].querySelector('h3').focus({preventScroll:true})
    }
    for(const type of ['wheel','touchstart','keydown','pointerdown'])U.addEventListener(type,()=>{lock=null},{passive:true})
    U.addEventListener('scroll',schedule,{passive:true})
    addEventListener('resize',schedule)
    new ResizeObserver(schedule).observe(root)
    document.addEventListener('visibilitychange',()=>{if(document.hidden)silence();schedule()})
    return {
      pair(side){return current?entries[side][current]:null},
      arrive(target){
        const index=activeEntries().findIndex(el=>el===target||el.contains(target))
        if(index<0)return
        lock={index,y:U.scrollTop,arrived:true}
        indicate(index)
        schedule()
      },
      show,
      preview(){return speaking||yo?null:chosen},
      check(k,blocked){
        if(k!=='brand')chosen=null
        if(speaking&&(k!=='brand'||blocked||yo))silence()
      },
      enter(k,side,target){
        chosen=null
        silence()
        if(k!=='brand')return
        lock=null
        const idx=entries[side].findIndex(el=>el===target||el.contains(target))
        indicate(Math.max(0,idx))
        if(side==='a'&&(!target||target.id==='p-brand-prime'))show('final')
        schedule()
      }
    }
  })()

  Bl().catch((e) => {
    console.warn("The 3D part did not start", e), T = null, Vt = null, Di(), b || (c("still").src = "a/still-4.webp"), re.classList.add("flat"), kn(Tn);
  });
})();
/*! The shape of the character in #you: hanzi-writer-data, (c) Arphic Technology, Arphic Public License */
