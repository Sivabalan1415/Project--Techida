
$(document).ready(function () {
    $(".fa-chevron-down").click(function () {
        $(this).parent().siblings('.content').slideToggle();
        $(this).parents().siblings().find('.content').slideUp();
        $(this).toggleClass('rotate');
        $(this).parents().siblings().find('.fa-chevron-down').removeClass('rotate');
    });
    $('.model-btn').click(function () {
        $('.model').fadeIn();
        $('.model-container').slideDown();
    });
    $('.model').click(function () {
        $('.model').fadeOut();
    });
    $('.form-btn').click(function () {
        var text = $('.text').val();
        var name = $('.nameval').val();
        var email = $('.emailval').val();
        var subject = $('.subjectval').val();
        var message = $('.messageval').val();

        if (text == "") {
            alert('Please Enter Details')
        }
        else {
            $('.form').fadeIn();
            $('.name').text(name)
            $('.email').text(subject)
            $('.Subject').text(email)
            $('.message ').text(message)
        }
        $('.form').click(function () {
            $('.form').fadeOut();
        });
    });
    $('.nav li').click(function () {
        $(this).addClass('a-act').siblings().removeClass('a-act');
    });
    $('.c-act-btn').click(function(){
        $(this).parents('.col-sm-3').addClass('c-act').siblings().removeClass('c-act');
    });
});
