<div class="container">
  <div class="row">
    <div class="col aaaaV">
      <p>Admission Open</p>&nbsp;<i class="far fa-hand-point-right" style="margin-top: 13px; color:white;"></i>&nbsp;
      <p>admission@roshniparamedical.com</p>
      <a type="button" class="btn btn-link" data-bs-toggle="modal" data-bs-target="#myModal">
        <p style="margin-top: -8px;"><span class="aaaaD"> Admission Enquiry</span></p>
      </a>
      &nbsp;<i class="fas fa-phone-alt" style="margin-top: 13px; color:white;"></i>&nbsp;<p>+91 9209099971 / 8686897474 </p>
    </div>
  </div>
  <div class="modal" id="myModal">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Enquiry Form</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <form id="contact-forms" name="contact-fomrs" action="maill.php" method="POST">
            <div class="mb-3">
              <label class="form-label required">Full Name</label>
              <input type="text" id="name" name="name" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label required">Email</label>
              <input type="email" id="email" name="email" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label required">Mobile Number</label>
              <input type="text" id="mob" name="mob" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label required">Enter Programme</label>
              <input type="text" id="programme" name="programme" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label required">Enter State</label>
              <input type="text" id="state" name="state" class="form-control">
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="submit" class="btn btn-primary" onclick="document.getElementById('contact-forms').submit();">Submit</button>
          <button type="submit" class="btn btn-danger">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</div>