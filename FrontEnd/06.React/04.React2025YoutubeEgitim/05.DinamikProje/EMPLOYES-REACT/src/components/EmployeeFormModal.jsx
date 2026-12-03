import { useState } from 'react';
import { Modal, ModalHeader, ModalBody, ModalFooter, Button, FormGroup, Label, Input, Form, } from 'reactstrap';

function EmployeeFormModal(props) {

  // Formdan gelen verileri tutmak için yazıldı
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    gender: "",
    department: ""
  });

  /*
  event.target
  Olayı tetikleyen HTML elemanı. Yani input'un kendisi. Özellikleri:

  event.target.name → input'un name attribute'u ("name", "email", ...)

  event.target.value → o anki değer ("Ali" gibi)

  const { name, value } = event.target
  Destructuring. event.target'ten name ve value'yu al: 
  // Bu satır şununla aynı:
      const name = event.target.name;
      const value = event.target.value;

  setFormData(prevState => ({ ... }))
Fonksiyon formu — prevState en güncel state'i verir.

{ ...prevState, [name]: value }
Dinamik key update. Parçalayalım:

...prevState → mevcut alanların hepsi korunur: { name: "", email: "ali@...", address: "", phone: "" }

[name]: value → computed property. name değişkeninin değeri ne ise o key güncellenir.

Örnek: Kullanıcı email alanına "ali@mail.com" yazdığında:

name = "email"

value = "ali@mail.com"

[name]: value = email: "ali@mail.com"

Sonuç: Sadece email güncellenir, diğerleri korunur.

 */

  function HandleChange(event) {
    const { name, value } = event.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }


  /*
  event.preventDefault()
  En önemli satır. Form'un varsayılan davranışı → sayfayı yenilemek. Bu satır olmadan, Kaydet'e basınca sayfa yenilenir, state sıfırlanır, her şey kaybolur.
  
  preventDefault() → "Varsayılan davranışı iptal et, sen işini yap."
  
  props.onAddEmployee(formData)
  App'teki AddEmployee'i çağırır, formData'yı argüman olarak geçirir.
  
  Akış:
  
  Modal: props.onAddEmployee({ name: "Ali", ... })
    ↓
  App: AddEmployee(newEmployee = { name: "Ali", ... })
    ↓
  App: setEmployees([...prev, { ...newEmployee, id: 4 }])
    ↓
  employees güncellenir → tüm sayfa yeniden render
  
  props.onCloseAddModel()
  App'teki CloseAddModel'i çağırır → isAddModalOpen = false → modal kapanır.
  
  setFormData({ ... boş ... })
  Formu temizle. Modal kapansa da formData state'i burada kalır. Bir sonraki açılışta eski veri görünmesin diye sıfırlıyoruz.
  */

  function HandleSubmit(event) {
    event.preventDefault();
    //alert(formData.name)

    event.preventDefault();
    props.onAddEmployee(formData)
    props.onCloseAddModel();
    setFormData({
      name: "",
      email: "",
      address: "",
      phone: "",
      gender: "",
      department: ""
    })

  }

  return (

    <Modal isOpen={props.isOpen} toggle={props.onCloseAddModel}>
      <ModalHeader>Çalışan Formu</ModalHeader>

      <ModalBody>
        <Form id="employeeForm" onSubmit={HandleSubmit}>
          <FormGroup>
            <Label for="name">Ad Soyad</Label>
            <Input
              id="name"
              type="text"
              placeholder="Ad bilgisi ..."
              required
              name="name"
              value={formData.name}
              onChange={HandleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="email">E-posta</Label>
            <Input
              id="email"
              type="email"
              placeholder="E-Posta bilgisi ..."
              name="email"
              value={formData.email}
              onChange={HandleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="address">Adres</Label>
            <Input
              id="address"
              type="text"
              placeholder="Adres bilgisi ..."
              name="address"
              value={formData.address}
              onChange={HandleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label for="phone">Telefon</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="Telefon bilgisi ..."
              name="phone"
              value={formData.phone}
              onChange={HandleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label className="d-block mb-2">Gender</Label>
            <div className="d-flex gap-3">
              <FormGroup check>
                <Label check>
                  <Input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={HandleChange}
                  />{" "}
                  Male
                </Label>
              </FormGroup>
              <FormGroup check>
                <Label check>
                  <Input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={HandleChange}
                  />{" "}
                  Female
                </Label>
              </FormGroup>
            </div>
          </FormGroup>

          <FormGroup>
            <Label for="department">Department</Label>
            <Input
              id="department"
              type="select"
              name="department"
              value={formData.department}
              onChange={HandleChange}
            >
              <option value="" disabled>Seçiniz...</option>
              <option value="Yazılım">Yazılım</option>
              <option value="İK">İnsan Kaynakları</option>
              <option value="Satış">Satış</option>
              <option value="Pazarlama">Pazarlama</option>
            </Input>
          </FormGroup>
        </Form>
      </ModalBody>

      <ModalFooter>
        <Button type="button" color="secondary" onClick={props.onCloseAddModel}>Cancel</Button>
        <Button type="submit" form="employeeForm" color="primary">Save</Button>
      </ModalFooter>
    </Modal>
  );
}

export default EmployeeFormModal;