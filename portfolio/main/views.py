from django.shortcuts import render, redirect
from django.contrib import messages
from .models import Project, Skill
from .forms import ContactForm


def home(request):
    projects = Project.objects.all()[:6]
    skills = Skill.objects.all()
    form = ContactForm()

    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(
                request,
                "Thank you! Your message has been sent successfully.",
            )
            return redirect("home")

    context = {
        "projects": projects,
        "skills": skills,
        "form": form,
    }
    return render(request, "main/home.html", context)
