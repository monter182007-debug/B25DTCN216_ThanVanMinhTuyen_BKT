// Lay du lieu tren local
let employs = JSON.parse(localStorage.getItem("employ_data")) || [];

// Luu du lieu tren local
const saveAndRender = () => {
  localStorage.setItem("employ_data", JSON.stringify(employs));

  // load lai du lieu tim kiem
  // render danh sach
  renderEmploy();
};

let editId = null;

// Lay du lieu tren HTML
const tbodyElement = document.querySelector("#tableBody");
const emptyStateElement = document.querySelector("#emptyState");
const btnSubmitElement = document.querySelector("#btnSubmit");
const inputNameElement = document.querySelector("#inputName");
const inputDobElement = document.querySelector("#inputDob");
const inputEmailElement = document.querySelector("#inputEmail");
const inputAddressElement = document.querySelector("#inputAddress");
const formTitleElement = document.querySelector("#formTitle");

// Ham hien thi danh sach
const renderEmploy = (data = employs, i) => {
  if (data.length === 0) {
    tbodyElement.innerHTML = "";
    emptyStateElement.style.display = "block";
  } else {
    emptyStateElement.style.display = "none";
    tbodyElement.innerHTML = data
      .map(
        (employ) => `
  <tr id="row-NVMN2GOVDBY3X">
                <td>${employ.id}</td>
                <td class="td-name">${employ.name}</td>
                <td>${employ.dateBirth}</td>
                <td class="td-email">${employ.email}</td>
                <td>${employ.address}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="handleEdit(${employ.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-delete" onclick="removeEmploy(${employ.id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>
  `,
      )
      .join("");
  }
};

// Ham them nhan vien moi va sua thong tin
const handleSubmit = () => {
  // Lay du lieu va Validate
  const inputNameValue = inputNameElement.value.trim();
  const inputDobValue = inputDobElement.value.trim();
  const inputEmailValue = inputEmailElement.value.trim();
  const inputAddressValue = inputAddressElement.value.trim();

  if (
    !inputNameValue ||
    !inputAddressValue ||
    !inputDobValue ||
    !inputEmailValue
  ) {
    Swal.fire({
      icon: "error",
      title: "Loi Vui long nhap lai",
      text: "Loi ko duoc de trong",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
    return;
  }
  if (editId === null) {
    //Gom thanh 1 object
    const newEmploy = {
      id: employs.length + 1,
      name: inputNameValue,
      dateBirth: inputDobValue,
      email: inputEmailValue,
      address: inputAddressValue,
    };
    // Thuc hien chuc nang them
    employs.push(newEmploy);
    Swal.fire({
      title: "Them thanh cong",
      icon: "success",
      draggable: true,
    });
  } else {
    // thuc hien chuc nang sua
    const index = employs.findIndex((e) => e.id === editId);
    if (index !== -1) {
      if (
        !inputNameValue ||
        !inputAddressValue ||
        !inputDobValue ||
        !inputEmailValue
      ) {
        Swal.fire({
          icon: "error",
          title: "Loi Vui long nhap lai",
          text: "Loi ko duoc de trong",
          footer: '<a href="#">Why do I have this issue?</a>',
        });
        return;
      }
      employs[index].name = inputNameValue;
      employs[index].dateBirth = inputDobValue;
      employs[index].email = inputEmailValue;
      employs[index].address = inputAddressValue;
      Swal.fire({
        title: "Cap Nhat thanh cong",
        icon: "success",
        draggable: true,
      });
    }
    // ve lai trang thai them
    editId = null;
    formTitleElement.innerText = "Thêm nhân viên mới";
    btnSubmitElement.innerText = "Thêm nhân viên";
  }
  // Luu va render du lieu
  saveAndRender();
  // resetForm
  resetForm();
};

// Ham hien chuc nang sua
const handleEdit = (id) => {
  const employ = employs.find((e) => e.id === id);
  if (employ) {
    // Tu dong fill vao o sua
    inputNameElement.value = employ.name;
    inputAddressElement.value = employ.address;
    inputDobElement.value = employ.dateBirth;
    inputEmailElement.value = employ.email;

    editId = id;
    formTitleElement.innerText = "Cập nhật nhân viên";
    btnSubmitElement.innerText = "Lưu thay đổi  ";
  }
};
// Ham de xoa nhan vien
const removeEmploy = (id) => {
  if (confirm(`Ban co chac chan muon xoa nhan vien ko?`)) {
    employs = employs.filter((e) => e.id !== id);

    Swal.fire({
      title: "Xoa  thanh cong",
      icon: "success",
      draggable: true,
    });
  } else {
    return;
  }
  saveAndRender();
};

// Ham resetForm
const resetForm = () => {
  inputNameElement.value = "";
  inputAddressElement.value = "";
  inputDobElement.value = "";
  inputEmailElement.value = "";
};

renderEmploy();
// Bat su kien them
btnSubmitElement.addEventListener("click", handleSubmit);
