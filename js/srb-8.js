/*
      নিজের প্রয়োজন অনুযায়ী শুধু এই তালিকাটি পরিবর্তন করুন।
      title = কার্ডের নাম, url = গন্তব্য লিংক, icon = icons তালিকার ছবির নাম, theme = কার্ডের রং।
      theme-এর অনুমোদিত মান: coral, blue, green, purple, orange, teal, royal, pink, violet
      অন্য ব্যবহারকারীর জন্য ওয়েবপেজে কোনো সম্পাদনা অপশন দেখানো হয় না।
    */
    const links = [
      { title: "এসআরবি - ৮ ফোনবুক", url: "https://masumbillah6778.github.io/srb-8-phonebook/index.html", theme: "coral", icon: "home" },
      { title: "বদলী সদস্যদের তালিকা", url: "https://masumbillah6778.github.io/srb/html/transfer-member.html", theme: "blue", icon: "dashboard" },
      { title: "কর্তন রেশন ক্যালকুলেটর", url: "https://masumbillah6778.github.io/srb/html/korton-ration-calculator.html", theme: "green", icon: "search" },
      { title: "বয়স নির্ণয়কারী ক্যালকুলেটরে", url: "https://masumbillah6778.github.io/html/age-calculator.html", theme: "purple", icon: "settings" },
      { title: "CRMS এর গুরুত্বপূর্ণ অপশন", url: "https://masumbillah6778.github.io/srb/html/crms-important-tips.html", theme: "orange", icon: "users" },
      { title: "আপডেট চলছে", url: "#", theme: "teal", icon: "download" },
      { title: "আপডেট চলছে", url: "#", theme: "royal", icon: "globe" },
      { title: "CRMS", url: "http://ration.police.gov.bd/Login", theme: "pink", icon: "mail" },
      { title: "যোগাযোগ করুন", url: "tel:+8801754604359", theme: "violet", icon: "phone" }
    ];

    // প্রতিটি আইকনের সরাসরি ছবির লিংক দিন (PNG, JPG, WEBP ইত্যাদি)।
    // নিচের example.com লিংকগুলো নমুনা—নিজের ছবির URL দিয়ে বদলে দিন।
    const icons = {
      home: "https://rab-8.github.io/images/SRB-8.png",
      dashboard: "https://rab-8.github.io/images/SRB-8.png",
      search: "https://rab-8.github.io/images/calculator.png",
      settings: "https://rab-8.github.io/images/calculator.png",
      users: "https://masumbillah6778.github.io/images/icon/bd-police.png",
      download: "https://example.com/download.png",
      globe: "https://example.com/globe.png",
      mail: "https://masumbillah6778.github.io/images/icon/bd-police.png",
      phone: "https://rab-8.github.io/images/call.png"
    };

    const container = document.getElementById("linkCards");
    links.forEach(item => {
      const card = document.createElement("a");
      card.className = `card ${item.theme || "blue"}`;
      card.href = item.url;
      card.target = item.url.startsWith("http") ? "_blank" : "_self";
      if (item.url.startsWith("http")) card.rel = "noopener noreferrer";
      card.setAttribute("aria-label", `${item.title} খুলুন`);
      const iconUrl = icons[item.icon] || icons.globe;
      card.innerHTML = `
        <div class="card-top">
          <div class="icon-wrap" aria-hidden="true">
            <img class="card-icon" src="" alt="" loading="lazy">
          </div>
          <div class="card-content">
            <h2></h2>
            <span class="url"><span class="link-symbol">🔗</span><span class="url-text"></span></span>
          </div>
        </div>
        <div class="card-bottom"><span class="visit">সাইটে যান <span class="arrow">→</span></span></div>`;
      card.querySelector(".card-icon").src = iconUrl;
      card.querySelector("h2").textContent = item.title;
      card.querySelector(".url-text").textContent = item.url.replace(/^https?:\/\//, "");
      container.appendChild(card);
    });
