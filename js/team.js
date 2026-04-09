function openPopup(member) {
    const popup = document.getElementById("popup");
    const popupImage = document.querySelector(".popup-left img");
    const popupTitle = document.querySelector(".popup-text h3");
    const popupPosition = document.querySelector(".popup-text h2");
    const popupDescription = document.querySelector(".popup-right p");

    if (member === 'rj') {
        // RJ Lino's content
        popupImage.src = "img/team/2.svg"; // Ganti dengan path gambar yang benar
        popupTitle.textContent = "RJ LINO";
        popupPosition.textContent = "Managing Director";
        popupDescription.textContent = "Richard Joost Lino is the Managing Director of RJL Infinity Partner. As the company’s leader, he is responsible for managing RJL’s operations and company strategies. He is also responsible for both the company’s success and any setbacks. Additionally, Lino makes strategic decisions and leads the executive team.\n\nPreviously, he served as the President and Director of state-owned PT Pelindo II between 2009 and 2015, significantly increasing the company’s net profit. He completed his diploma in hydraulic engineering at Delft University of Technology in the Netherlands. Additionally, he pursued further education in India, Japan, and the USA, earning a Master of Business Administration from the Institute for Education and Development of Management in Jakarta.\n\nTempo magazine recognized Lino as one of the best CEOs of State-Owned Enterprises in 2012.";
    } else if (member == 'rudy'){
        popupImage.src = "img/team/1.svg"; // Ganti dengan path gambar yang benar
        popupTitle.textContent = "RUDY LIE";
        popupPosition.textContent = "President Commissioner";
        popupDescription.textContent = "Rudy Lie holds the position of President Commissioner at RJL Infinity Partner. His role involves coordinating the commissioner council. Rudy is responsible for overseeing RJL’s board activities and ensuring good corporate governance (GCG) while maintaining transparency, compliance, and ethical standards.\n\nRudy has also been the President Director of PT Bet Obaja International since 1998. He graduated from Tarumanagara University with a degree in Business Management.";
    } else if (member == 'julia'){
        popupImage.src = "img/team/3.svg"; // Ganti dengan path gambar yang benar
        popupTitle.textContent = "JULIA LEONARDO";
        popupPosition.textContent = "Executive Director";
        popupDescription.textContent = "Julia Leonardo is the Executive Director of RJL Infinity Partner who is responsible for developing and implementing strategies to promote the company’s vision and mission. She oversees daily operations, optimizes financial performance, manages RJL’s company assets, and maintains relationships with various stakeholders.\n\nJulia holds a Bachelor of International Relations degree from Pelita Harapan University.";
    } else if (member == 'gerald'){
        popupImage.src = "img/team/5.svg"; // Ganti dengan path gambar yang benar
        popupTitle.textContent = "GERALD MALVIN";
        popupPosition.textContent = "Business Development Director";
        popupDescription.textContent = "Gerald is the Business Development Director for RJL Infinity Partner, he is responsible for expanding the company's operations and maintaining relationships with existing clients. Previously, he has held positions in various industries including biotechnology, e-commerce, and agricultural commodities, both in the United States and Indonesia.\n\nHe holds a Bachelor of Science (BS) degree in Food Science from the University of California, Davis, and a Master of Science (MSc) in Innovation, Entrepreneurship, and Management from Imperial College London.";
    }
    // Tambahkan else if untuk anggota tim lainnya seperti 'rudy', 'julia', dll.

    popup.style.display = "flex"; // Tampilkan popup

// Event listener untuk menutup popup saat klik di luar konten popup
    popup.addEventListener('click', function(event) {
        const popupContent = document.querySelector('.popup-content');
        if (!popupContent.contains(event.target)) {
            closePopup(); // Panggil fungsi untuk menutup popup
        }
    });
}

// Fungsi untuk menutup popup
function closePopup() {
    const popup = document.getElementById("popup");
    popup.style.display = "none"; // Sembunyikan popup
}