// filter.js
(function () {
	const courses = [
		{ id: "CS101", name: "Nhập môn lập trình", instructor: "Nguyễn Văn A", credits: 3, category: "co-so", categoryLabel: "Cơ sở" },
		{ id: "CS102", name: "Cấu trúc dữ liệu", instructor: "Trần Thị B", credits: 4, category: "co-so", categoryLabel: "Cơ sở" },
		{ id: "CS201", name: "Cơ sở dữ liệu", instructor: "Lê Văn C", credits: 3, category: "co-so", categoryLabel: "Cơ sở" },
		{ id: "SE301", name: "Phát triển web", instructor: "Phạm Thị D", credits: 3, category: "chuyen-nganh", categoryLabel: "Chuyên ngành" },
		{ id: "SE302", name: "Ứng dụng di động", instructor: "Hoàng Văn E", credits: 4, category: "chuyen-nganh", categoryLabel: "Chuyên ngành" },
		{ id: "SE303", name: "An toàn thông tin", instructor: "Đỗ Thị F", credits: 2, category: "chuyen-nganh", categoryLabel: "Chuyên ngành" }
	];

	const tbody = document.getElementById("coursesTbody");
	const categorySelect = document.getElementById("filterCategory");
	const creditsSelect = document.getElementById("filterCredits");

	if (!tbody || !categorySelect || !creditsSelect) {
		return;
	}

	const renderRows = () => {
		const rows = courses
			.map((course) => `
				<tr data-category="${course.category}" data-credits="${course.credits}">
					<td>${course.id}</td>
					<td>${course.name}</td>
					<td>${course.instructor}</td>
					<td>${course.credits}</td>
					<td>${course.categoryLabel}</td>
				</tr>
			`)
			.join("");

		tbody.innerHTML = rows;
	};

	const applyFilters = () => {
		const selectedCategory = categorySelect.value;
		const selectedCredits = creditsSelect.value;
		const rows = tbody.querySelectorAll("tr");

		rows.forEach((row) => {
			const rowCategory = row.getAttribute("data-category");
			const rowCredits = row.getAttribute("data-credits");

			const categoryMatch = selectedCategory === "all" || rowCategory === selectedCategory;
			const creditsMatch = selectedCredits === "all" || rowCredits === selectedCredits;

			row.classList.toggle("d-none", !(categoryMatch && creditsMatch));
		});
	};

	renderRows();
	applyFilters();

	categorySelect.addEventListener("change", applyFilters);
	creditsSelect.addEventListener("change", applyFilters);
})();
