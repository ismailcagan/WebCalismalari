import { useState, useEffect } from 'react';
import { Container } from 'reactstrap';
import Header from './components/Header';
import EmployeeList from './components/EmployeeList';
import Pagination from './components/Pagination';
import EmployeeFormModal from './components/EmployeeFormModal';
import EditModalEmployee from './components/EditModalEmployee';

function App() {

  const [employees, setEmployes] = useState([{
    id: 1,
    name: "isim_1",
    email: "isim_1@gmail.com",
    address: "isim_1 Adres",
    phone: "0111 111 11 11",
    gender: "male",
    department: "Yazilim"
  },
  {
    id: 2,
    name: "isim_2",
    email: "isim_2@gmail.com",
    address: "isim_2 Adres",
    phone: "0222 222 22 22",
    gender: "female",
    department: "Pazarlama"
  },
  {
    id: 3,
    name: "isim_3",
    email: "isim_3@gmail.com",
    address: "isim_3 Adres",
    phone: "0333 333 33 33",
    gender: "male",
    department: "Satış"
  },
  {
    id: 4,
    name: "isim_4",
    email: "isim_4@gmail.com",
    address: "isim_4 Adres",
    phone: "0444 444 44 44",
    gender: "male",
    department: "Satış"
  },
  ])

  // Modal açık kapatmak için yazıldı
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  function OpenModel() {
    setIsAddModalOpen(true)
  }
  function CloseAddModel() {
    setIsAddModalOpen(false)
  }
  //++++++++++++++++++++++++++++++++++++++++++++++++
  // Diziye Yeni Veri Eklemek İçin Yazıldı

  /*
  NOT --> React spread operator (...), temelde ES6 ile gelen JavaScript yayılma operatörünün React içinde dizi, nesne ve bileşen prop'larıyla birlikte kullanılmasıdır; yinelenebilir (iterable) yapıları veya nesne özelliklerini açarak kopyalama, birleştirme ve prop aktarma işlemlerini kolaylaştırır.
  
  [...prevEmployees, yeni]
  Spread operatörü. Mevcut diziyi kopyalar ve sonuna yeni elemanı ekler. Sonuç yeni bir dizi — React için "değişti" sinyali.
  */

  /*
  prevEmployees.map(emp => emp.id) → tüm id'leri dizi olarak çıkarır: [1, 2, 3]
  
  ... (spread) → dizi elemanlarını ayrı argümanlara açar: Math.max(1, 2, 3)
  
  Math.max(1, 2, 3, 0) → en büyük sayı: 3 (0 fallback: dizi boşsa Math.max(0) = 0)
  
  + 1 → 4
  
  Sonuç: Yeni çalışanın id'si 4. Mevcut en büyük id'nin bir fazlası.
  
  { ...newEmployee, id: ... }
  Spread + override. Önce newEmployee'nin tüm alanlarını kopyalar (name, email, address, phone), sonra id'yi ekler. Sonuç: id'li tam obje.
  
  💡 Sıra önemli: { id: 4, ...newEmployee } yazsaydık, newEmployee içinde id olsaydı üzerine yazardı. Bizim yazdığımız sırada id en sonda, o yüzden garantili.
  */

  function AddEmployee(newEmployee) {
    setEmployes(prevEmployees => [
      ...prevEmployees,
      {
        ...newEmployee,
        id: Math.max(...prevEmployees.map(emp => emp.id), 0) + 1
      }
    ])
  }

  // GÜNCELLEME İŞLEMİ YAPILDI

  const [isEditModalOpen, setIsEditModalOpen] = useState(false) // MODALIN AÇILIP KAPANMASINI KONTROL EDİYOR
  const [selectedEmployee, setSelectedEmployee] = useState(null) // hangi çalışan güncellenecek

  function editClick(employee) {
    setIsEditModalOpen(true)// model açılır
    setSelectedEmployee(employee)
  }
  function editEmployee(updateEmployee) {
    setEmployes(prevEmployee =>
      prevEmployee.map(emp =>
        emp.id === updateEmployee.id ? updateEmployee : emp
      )
    )
  }

  function closedEditModal() {
    setIsEditModalOpen(false)
    setSelectedEmployee(null)
  }


  // SİLME İŞLEMİ
  const [selectedEmployees, setSelectedEmployees] = useState([])

  function deleteClick(employee) {
    const onay = window.confirm(`${employee.name} silinsin mi?`);
    if (onay) {
      setEmployes(prev => prev.filter(emp => emp.id !== employee.id));
      //setSelectedEmployees(prev => prev.filter(id => id !== employee.id));
    }
  }

  function deleteSelectedEMployees() {
    const onay = window.confirm(`${selectedEmployees.length} çalışan silinsin mi?`);
    if (onay) {
      setEmployes(prev => prev.filter(emp => !selectedEmployees.includes(emp.id)));
      setSelectedEmployees([]);
    }
  }

  // PAGİNATİON
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 3

  const totalPages = Math.ceil(employees.length / itemsPerPage);

  const indexOfLastEmployee = currentPage * itemsPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - itemsPerPage
  const currentEmployees = employees.slice(indexOfFirstEmployee, indexOfLastEmployee)

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [employees.length, currentPage, totalPages]);


  return (
    <Container className='mt-4'>
      <Header
        title={"Manage Employess"}
        onOpenAddModal={OpenModel}
        onDeleteSelected={deleteSelectedEMployees}
      />

      <EmployeeList
        //employees={employees}
        employees={currentEmployees}
        onEditClickItemList={editClick}
        onDeleteClickItemList={deleteClick}
        selectedEmployees={selectedEmployees}
        setSelectedEmployees={setSelectedEmployees}
      />

      <EmployeeFormModal
        isOpen={isAddModalOpen}
        onCloseAddModel={CloseAddModel}
        onAddEmployee={AddEmployee}
      />

      <EditModalEmployee
        isOpen={isEditModalOpen}
        employee={selectedEmployee}
        onCloseEditModal={closedEditModal}
        onEditEmployee={editEmployee}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}       // ← değişken
        employees={employees}
        onPageChange={setCurrentPage}  // ← YENİ (bir önceki mesajda eklenecekti)
      />
    </Container>
  );
}

export default App
