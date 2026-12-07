/* Animate.css 4 的動畫 class 是 animate__animated，不是舊版的 animated */
new WOW({ animateClass: "animate__animated" }).init();

/* 輪播切到下一張時，把該張的 wow 再播一次（隱藏中的投影片在載入時就已經播完） */
var enrollCarousel = document.getElementById("carouselExampleCaptions");
if (enrollCarousel) {
    enrollCarousel.addEventListener("slid.bs.carousel", function (event) {
        var nodes = event.relatedTarget.querySelectorAll(".wow");
        nodes.forEach(function (el) {
            el.classList.remove("animate__animated");
            el.style.visibility = "hidden";
            void el.offsetWidth;
            el.style.visibility = "visible";
            el.classList.add("animate__animated");
        });
    });
}
    

$(function () {
    //Counterup 2
    const counterUp = window.counterUp.default
    const callback = entries => {
        entries.forEach(entry => {
            const el = entry.target
            if (entry.isIntersecting && !el.classList.contains('is-visible')) {
                counterUp(el, {
                    duration: 2000,
                    delay: 16,
                })
                el.classList.add('is-visible')
            }
        })
    }
    const IO = new IntersectionObserver(callback, { threshold: 1 })
    const el = document.querySelector('.s04-count01')
    IO.observe(el)
    const el2 = document.querySelector('.s04-count02')
    IO.observe(el2)
    const el3 = document.querySelector('.s04-count03')
    IO.observe(el3)
    const el4 = document.querySelector('.s04-count04')
    IO.observe(el4)

    //授課地點選單
    $.ajax({
        type: 'GET',
        url: 'js/YitianPlaceData.json',
        dataType: 'json',
        success: function(data) {
            console.log(data);

            $("#s09-select-city").empty();
            $("#s09-select-city").append(`<option value="" class="text-center" selected disabled>---請選擇上課點---</option>`);
            data.forEach(function(item) {
                let strHTML = `<option value="${item.CityName}">${item.CityName}</option>`;
                $("#s09-select-city").append(strHTML);
            });
        },
        error: function() {
            Swal.fire({
                title: "連線錯誤",
                text: "取得縣市資料錯誤!",
                icon: "error"
            });
        }
    })
});
