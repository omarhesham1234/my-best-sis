function scrollToWhy() {
    document.getElementById('why').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('unlock-btn').addEventListener('click', function() {
    const text = document.getElementById('hidden-text');
    text.innerHTML = "يا جنون يا حتة مني ويا نور عيني أنتي مش بس أختي أنتي أمي التانية وصاحبتي ودنيتي كلها بجد أنا فخور بيكي فخر ملوش آخر ومستعد أهد الدنيا وأبنيها ليكي من جديد عشان أشوفك دايمًا ملكة ومرفوعة الراس أنا حيطتك اللي ساندة في ضهرك وضهرك اللي بيتحمل عنك أي تعب وأمانك اللي مش بيخون لو ضاقت بيكي حضني هو بيتك وروحي فداكي وعمري كله مرسوم عشان ضحكتك ونور عينيكي وبس بموت فيكي يا أغلى من روحي وهفضل سندك وصاحبك لحد آخر يوم في عمري ";
    text.style.color = "#e74c3c";
    text.style.fontWeight = "bold";
    this.style.display = 'none';
})