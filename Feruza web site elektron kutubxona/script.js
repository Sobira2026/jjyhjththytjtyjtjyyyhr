$(document).ready(function() {
    $(document).ready(function() {

// >>>>>>> BU YERDAN QO'SHING (1-JOY) >>>>>>>
    const bookPagesData = {
        "O'tkan kunlar": [
            "1-sahifa: 1264-inchi hijriy, dalv oyining o'n yettinchisi, qishki kunlarning biri, quyosh botqan, tevarakdan shom azoni eshitiladir...",
            "2-sahifa: Darbozasi sharqi-janubiyga qaratib qurilg'an bu dong'dor saroyni Toshkand, Samarqand va Buxoro savdogarlari egallaganlar...",
            "3-sahifa: Otabek Yusufbek hoji o'g'li Marg'ilonga savdo ishi bilan kelgan edi..."
        ],
        "Mehrobdan chayon": [
            "1-sahifa: Qo'qon xonligining so'nggi yillarida kechgan voqealar bayoni...",
            "2-sahifa: Ra'no va Anvar taqdiri atrofida rivojlanuvchi sahifalar..."
        ],
        "Shum bola": [
            "1-sahifa: Meni «Shum bola» deb atashadi. To'g'ri, ozgina sho'xligim bor...",
            "2-sahifa: Safarimiz davomida boshimizdan o'tgan qiziqarli sarguzashtlar..."
        ]
    };

    let currentPages = [];
    let currentPageIndex = 0;

    function renderCurrentPage() {
        if (currentPages.length === 0) return;

        $("#modalBookText").text(currentPages[currentPageIndex]);
        $("#pageIndicator").text((currentPageIndex + 1) + " / " + currentPages.length);

        $("#prevPageBtn").prop("disabled", currentPageIndex === 0);
        $("#nextPageBtn").prop("disabled", currentPageIndex === currentPages.length - 1);
    }
// <<<<<<< SHU YERGACHA QO'SHING (1-JOY) <<<<<<<

    // 1. JONLI QIDIRUV FUNKSIYASI
    
    // 1. JONLI QIDIRUV FUNKSIYASI
    $("#searchInput").on("keyup", function() {
        let value = $(this).val().toLowerCase();
        $(".book-card").filter(function() {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
        });
    });

    // 2. MODAL OYNA OCHISH ("O'qish" tugmasi bosilganda)
    $(".Oqish-btn").click(function(e) {
        e.preventDefault();
        
        // Bosilgan kartochkadan kitob nomi va muallifini olamiz
        let card = $(this).closest(".book-card");
        let bookName = card.find("h3").text();
        let bookAuthor = card.find("p").text();
        
        // Ma'lumotlarni modal oynaga joylaymiz
        $("#modalBookTitle").text(bookName);
        $("#modalBookAuthor").text("Muallif: " + bookAuthor);
        
        // Modalni chiroyli animatsiya bilan ochamiz
        $("#bookModal").fadeIn(300);
    });
    // Ma'lumotlarni modal oynaga joylaymiz
        $("#modalBookTitle").text(bookName);
        $("#modalBookAuthor").text("Muallif: " + bookAuthor);

// >>>>>>> BU YERDAN QO'SHING (2-JOY) >>>>>>>
        currentPages = bookPagesData[bookName.trim()] || ["Ushbu kitob matni hali kiritilmagan."];
        currentPageIndex = 0;
        renderCurrentPage();
        $("#bookModal").addClass("open-modal");
// <<<<<<< SHU YERGACHA QO'SHING (2-JOY) <<<<<<<
        
        // Modalni chiroyli animatsiya bilan ochamiz
        $("#bookModal").fadeIn(300);
        // Modalni chiroyli animatsiya bilan ochamiz
    });

// >>>>>>> BU YERDAN QO'SHING (3-JOY) >>>>>>>
    $("#nextPageBtn").click(function() {
        if (currentPageIndex < currentPages.length - 1) {
            currentPageIndex++;
            renderCurrentPage();
        }
    });

    $("#prevPageBtn").click(function() {
        if (currentPageIndex > 0) {
            currentPageIndex--;
            renderCurrentPage();
        }
    });
// <<<<<<< SHU YERGACHA QO'SHING (3-JOY) <<<<<<<

    // Modalni yopish (X tugmasi yoki tashqari qism bosilganda)

    // Modalni yopish (X tugmasi yoki tashqari qism bosilganda)
    $(".close-btn").click(function() {
        $("#bookModal").fadeOut(300);
    });

    $(window).click(function(e) {
        if ($(e.target).is("#bookModal")) {
            $("#bookModal").fadeOut(300);
        }
    });

    // 3. SEVIMLILAR (YURAKCHA) TUGMASI
    $(".like-btn").click(function() {
        // Agar oq yurak bo'lsa qizilga, qizil bo'lsa oqqa o'zgartiramiz
        if ($(this).text() === "🤍") {
            $(this).text("❤️");
        } else {
            $(this).text("🤍");
        }
    });

    // 4. LOGIN FORMASINI TEKSHIRISH
    $("#loginBtn").click(function(e) {
        e.preventDefault();
        
        let login = $("#loginInput").val().trim();
        let password = $("#passInput").val().trim();
        let messageBox = $("#loginMessage");

        if (login === "" || password === "") {
            messageBox.css("color", "red").text("Iltimos, login va parolni to'liq kiriting!");
        } else {
            messageBox.css("color", "green").text("Xush kelibsiz, " + login + "! Tizimga muvaffaqiyatli kirdingiz.");
            // Inputlarni tozalab qo'yamiz
            $("#loginInput").val("");
            $("#passInput").val("");
        }
    });

});