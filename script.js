document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".pro-container .pro");
    const limitPerPage = 5;  // Items per page
    const paginationSize = 4; // Max pagination buttons
    const totalPages = Math.ceil(items.length / limitPerPage);
    let currentPage = 1;
    

    

    function range(start, end) {
        return Array.from({ length: end - start + 1 }, (_, i) => i + start);
    }

    function getPageList(totalPages, page, maxLength) {
        const sideWidth = maxLength < 9 ? 1 : 2;
        const leftWidth = (maxLength - sideWidth * 2 - 3) >> 1;
        const rightWidth = (maxLength - sideWidth * 2 - 3) >> 1;

        if (totalPages <= maxLength) {
            return range(1, totalPages);
        }
        if (page <= maxLength - sideWidth - 1 - rightWidth) {
            return range(1, maxLength - sideWidth - 1)
                .concat([0], range(totalPages - sideWidth + 1, totalPages));
        }
        if (page >= totalPages - sideWidth - 1 - rightWidth) {
            return range(1, sideWidth)
                .concat([0], range(totalPages - sideWidth - 1 - rightWidth - leftWidth, totalPages));
        }
        return range(1, sideWidth)
            .concat([0], range(page - leftWidth, page + rightWidth), [0], range(totalPages - sideWidth + 1, totalPages));
    }

    function showPage(whichPage) {
        if (whichPage < 1 || whichPage > totalPages) return false;

        currentPage = whichPage;

        
       

        // Hide all items and show only the selected ones
        items.forEach((item, index) => {
            item.style.display = index >= (currentPage - 1) * limitPerPage && index < currentPage * limitPerPage
                ? "block"
                : "none";
        });

        // Update pagination buttons
        document.querySelector(".pagination").innerHTML = ""; // Clear existing pagination

        const pagination = document.querySelector(".pagination");

        // Prev Button
        const prevBtn = document.createElement("li");
        prevBtn.classList.add("page-item", "previous-page");
        if (currentPage === 1) prevBtn.classList.add("disabled");
        prevBtn.innerHTML = `<a href="javascript:void(0)" class="page-link">Prev</a>`;
        prevBtn.addEventListener("click", () => showPage(currentPage - 1));
        pagination.appendChild(prevBtn);

        getPageList(totalPages, currentPage, paginationSize).forEach(item => {
            const pageItem = document.createElement("li");
            pageItem.classList.add("page-item");
            if (item) {
                pageItem.classList.add("current-page");
                if (item === currentPage) pageItem.classList.add("active");
                pageItem.innerHTML = `<a href="javascript:void(0)" class="page-link">${item}</a>`;
                pageItem.addEventListener("click", () => showPage(item));
            } else {
                pageItem.classList.add("dots");
                pageItem.innerHTML = `<span>...</span>`;
            }
            pagination.appendChild(pageItem);
        });

        // Next Button
        const nextBtn = document.createElement("li");
        nextBtn.classList.add("page-item", "next-page");
        if (currentPage === totalPages) nextBtn.classList.add("disabled");
        nextBtn.innerHTML = `<a href="javascript:void(0)" class="page-link">Next</a>`;
        nextBtn.addEventListener("click", () => showPage(currentPage + 1));
        pagination.appendChild(nextBtn);

        return true;
    }

    // Initialize
    document.querySelector(".pro-container").style.display = "flex"; 
    showPage(1);
});


//sproduct slider
var mainimg = document.getElementById("mainimg");
var smallimg = document.getElementsByClassName("small-img");

for (let i = 0; i < smallimg.length; i++) {
  smallimg[i].onclick = function() {
    mainimg.src = smallimg[i].src;
  };
}