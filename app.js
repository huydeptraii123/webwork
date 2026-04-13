// app.js
$(function () {
	const $danhSachTab = $("#tab-danhsach");
	const $danhSachContainer = $("#danhsach-content");
	const $form = $("#registerForm");
	const $studentId = $("#studentId");
	const $fullName = $("#fullName");
	const $course = $("#course");
	const $currentCredits = $("#currentCredits");
	const $formMessage = $("#formMessage");
	const $studentIdInlineError = $("#studentIdInlineError");
	const $creditsWarning = $("#creditsWarning");

	if (!$danhSachTab.length || !$form.length) {
		return;
	}

	const setFieldError = ($field, errorId, message) => {
		const $error = $("#" + errorId);
		if (message) {
			$field.addClass("is-invalid");
			$error.text(message);
		} else {
			$field.removeClass("is-invalid");
			$error.text("");
		}
	};

	const normalizeName = (rawName) => {
		const compact = rawName.replace(/\s+/g, " ").trim().toLowerCase();
		if (!compact) {
			return "";
		}

		return compact
			.split(" ")
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(" ");
	};

	const validateStudentId = () => {
		const value = ($studentId.val() || "").trim();
		if (!value) {
			setFieldError($studentId, "studentIdError", "Vui lòng nhập mã sinh viên.");
			$studentIdInlineError.text("Không được để trống.");
			return false;
		}

		if (!/^SV\d{6}$/.test(value)) {
			setFieldError($studentId, "studentIdError", "Mã sinh viên phải theo định dạng SV + 6 chữ số.");
			$studentIdInlineError.text("Sai định dạng.");
			return false;
		}

		setFieldError($studentId, "studentIdError", "");
		$studentIdInlineError.text("");
		return true;
	};

	const validateCredits = () => {
		const value = ($currentCredits.val() || "").toString().trim();
		const credits = Number(value);

		if (value === "" || !Number.isInteger(credits)) {
			setFieldError($currentCredits, "currentCreditsError", "Vui lòng nhập số tín chỉ nguyên.");
			$creditsWarning.addClass("d-none");
			return false;
		}

		if (credits < 0 || credits > 25) {
			if (credits < 0) {
                setFieldError($currentCredits, "currentCreditsError", "Số tín chỉ không được âm.");
            } else {
                setFieldError($currentCredits, "currentCreditsError", "Bạn có thể bị quá tải");
            }
            $creditsWarning.addClass("d-none");
            return false;
		}

		setFieldError($currentCredits, "currentCreditsError", "");

		if (credits >= 20) {
			$creditsWarning.removeClass("d-none");
		} else {
			$creditsWarning.addClass("d-none");
		}

		return true;
	};

	if ($danhSachContainer.length) {
		$danhSachTab.one("shown.bs.tab", function () {
			$danhSachContainer.html('<div class="text-muted">Đang tải dữ liệu...</div>');

			$.get("danhsach.htm")
				.done((html) => {
					$danhSachContainer.html(html);
				})
				.fail(() => {
					$danhSachContainer.html('<div class="alert alert-danger mb-0">Lỗi tải nội dung tab Danh sách. Hãy chạy trang bằng web server (VD: Live Server) rồi thử lại.</div>');
				});
		});
	}

	$studentId.on("blur", validateStudentId);

	$fullName.on("blur", function () {
		const normalized = normalizeName(($fullName.val() || "").toString());
		$fullName.val(normalized);
		if (!normalized) {
			setFieldError($fullName, "fullNameError", "Vui lòng nhập họ tên.");
		} else {
			setFieldError($fullName, "fullNameError", "");
		}
	});

	$currentCredits.on("blur input", validateCredits);

	const $fields = $form.find("input, select").filter(":not([type='hidden'])");
	$fields.on("keydown", function (event) {
		if (event.key !== "Enter") {
			return;
		}

		event.preventDefault();
		const currentIndex = $fields.index(this);
		const $next = $fields.eq(currentIndex + 1);
		if ($next.length) {
			$next.focus();
		}
	});

	$form.on("submit", function (event) {
		event.preventDefault();

		const isStudentIdValid = validateStudentId();
		const fullNameValue = ($fullName.val() || "").toString().trim();
		const courseValue = ($course.val() || "").toString().trim();
		const isCreditsValid = validateCredits();

		if (!fullNameValue) {
			setFieldError($fullName, "fullNameError", "Vui lòng nhập họ tên.");
		} else {
			setFieldError($fullName, "fullNameError", "");
		}

		if (!courseValue) {
			setFieldError($course, "courseError", "Vui lòng chọn khóa học.");
		} else {
			setFieldError($course, "courseError", "");
		}

		if (isStudentIdValid && fullNameValue && courseValue && isCreditsValid) {
			$formMessage.html('<div class="alert alert-success mb-0">Đăng ký thành công.</div>');
			this.reset();
			$creditsWarning.addClass("d-none");
			$studentIdInlineError.text("");
			$form.find(".is-invalid").removeClass("is-invalid");
		} else {
			$formMessage.html('<div class="alert alert-warning mb-0">Vui lòng kiểm tra lại thông tin.</div>');
		}
	});
});
