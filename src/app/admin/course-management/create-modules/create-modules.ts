import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Crosshair, LucideAngularModule, Save, ShieldCheck } from 'lucide-angular';
// import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router'
import { CommonModule } from '@angular/common';
import { CourseService } from '../../../services/course/course-service';
import { SignalService } from '../../../services/signal/signal-service';
import { ICohort, ICourse } from '../../../utilities/interfaces';
import { Moduleservice } from '../../../services/module/moduleservice';


@Component({
  selector: 'app-create-modules',
  imports: [FormsModule, CommonModule, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './create-modules.html',
  styleUrl: './create-modules.css',
})
export class CreateModules {
  readonly ShieldCheck = ShieldCheck;
    readonly Crosshair = Crosshair;
    readonly Save = Save;
    fb = inject(FormBuilder);
    formGroup! : FormGroup;
    moduleService = inject(Moduleservice)
    // notify = inject(ToastrService)
    activatedRoute = inject(ActivatedRoute);
    id : any;
    isEdit = false;
    router = inject(Router)
    signalService = inject(SignalService)
    courseId = "";
    // actiivatedRoute = inject(ActivatedRoute)

    ngOnInit(): void {

        this.courseId = String(this.activatedRoute.snapshot.paramMap.get("courseId"));
        
        this.formInit()
        this.activatedRoute.queryParamMap.subscribe((query)=> {
            this.id = query.get("id");
        })

        if(this.id){
            this.isEdit = true;
            this.getStrategyToPatch(this.id);
        }
    }

    getStrategyToPatch(id : string){
      const x = this.signalService.courses();
      let y : any = {};
      x.forEach((x : ICourse)=> {
        if(x.id == id){
          y = x;
        }
      })

      this.formGroup.patchValue({
                name : y.name,
                description : y.description,
                
            })
    }

    formInit(){
        this.formGroup = this.fb.group({
            name : ["", Validators.required],
            description : ["", Validators.required],
        })
    }

    discard(){
        this.formGroup.reset()
        this.router.navigateByUrl("/app/strategies");
    }
   

    onSubmit() {
        const payload = {
            moduleName : this.formGroup.value.name,
            moduleDescription : this.formGroup.value.description,
            courseId : this.courseId
        }

        this.moduleService.createModule(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                // this.notify.success(res.message, "Success")
                this.router.navigateByUrl("/app/course-management/courses")
            }else {
                // this.notify.error(res.message, "Error")
            }
        })
        
    }

    updateStrategy(){
        const payload = {
            id : this.id,
            moduleName : this.formGroup.value.name,
            moduleDescription : this.formGroup.value.description,
            
        }

        this.moduleService.updateModule(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                // this.notify.success(res.message, "Success")
                this.router.navigateByUrl("/app/course-management/courses");
            }else {
                // this.notify.error(res.message, "Error")
            }
        })
    }
}
