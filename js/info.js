// -----------------------------
// INFO PAGE CARD TOGGLING
// -----------------------------
$(document).ready(function () {
  $(".info-card").on("click", function () {
    const target = $(this).data("target");

    // Close all panels EXCEPT the one under this card
    $(".info-panel").not(target).slideUp(300);

    // Toggle the selected one
    $(target).slideToggle(300);
  });
});



