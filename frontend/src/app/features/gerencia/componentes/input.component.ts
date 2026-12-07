
import { Component, input, model, computed, signal, viewChild, viewChildren, ElementRef, effect  } from '@angular/core';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { FormsModule, NgModel } from '@angular/forms';
import { FileUploadModule } from '@openng/optimus-ui/fileupload';
import { DatePickerModule } from '@openng/optimus-ui/datepicker';
import { SelectModule } from '@openng/optimus-ui/select';
import { MessageModule } from '@openng/optimus-ui/message';
import { Opcao } from '../models/opcao.model';
import { MultiSelectModule } from '@openng/optimus-ui/multiselect';

type TipoCampo = 'text' | 'date' | 'select' | 'img' | 'file';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [InputTextModule, DatePickerModule, SelectModule,
  MultiSelectModule, FileUploadModule, FormsModule, MessageModule],
  template: `
    <div class="flex flex-col gap-1 w-full">

      <label
        [attr.for]="tipoCampo() === 'select' && !multiplo() ? null : inputId()"
        class="font-exo2 font-semibold text-[#8000FF]"
      >
        {{ label() }}

        @if (obrigatorio()) {
          <span class="text-red-600">*</span>
        }
      </label>

      <!-- Input -->
       @if (tipoCampo() === 'text') {

        <input
          pInputText
          [id]="inputId()"
          [type]="tipo()"
          [placeholder]="placeholder()"
          [ngModel]="valor() ?? ''"
          (ngModelChange)="valor.set($event)"
          [ngModelOptions]="{ standalone: true }"
          [required]="obrigatorio()"
          [disabled]="desabilitado()"
          (input)="valor.set($any($event.target).value)"
          (blur)="tocado.set(true)"
          [class.border-red-500]="mostrarErro()"
          [class.border-gray-300]="!mostrarErro()"
          class="w-full h-10 px-2 text-sm border border-gray-300 rounded-md shadow-none"
        />

      }

      <!-- Input de data -->
      @else if (tipoCampo() === 'date') {

        <p-datepicker
          [inputId]="inputId()"
          [ngModel]="dataSelecionada()"
          (ngModelChange)="valor.set($event)"
          [ngModelOptions]="{ standalone: true }"
          [dateFormat]="formatoData()"
          [placeholder]="placeholder()"
          [disabled]="desabilitado()"
          [required]="obrigatorio()"
          [showIcon]="true"
          [fluid]="true"
          [inputStyleClass]="'w-full h-10 text-sm'"
        />

      }

      <!-- Select -->
      @else if (tipoCampo() === 'select') {

        @if (multiplo()) {
          <p-multiselect
            [inputId]="inputId()"
            [options]="opcoes()"
            optionLabel="nome"
            optionValue="id"
            [ngModel]="$any(valor())"
            (ngModelChange)="valor.set($event)"
            [ngModelOptions]="{ standalone: true }"
            [placeholder]="placeholder()"
            [disabled]="desabilitado()"
            [fluid]="true"
            display="chip"
            styleClass="w-full"
          />
        } @else {
          <p-select
            [inputId]="inputId()"
            [options]="opcoes()"
            optionLabel="nome"
            optionValue="id"
            [ariaLabel]="label()"
            [ngModel]="$any(valor())"
            (ngModelChange)="valor.set($event)"
            [ngModelOptions]="{ standalone: true }"
            [placeholder]="placeholder()"
            [disabled]="desabilitado()"
            [required]="obrigatorio()"
            [fluid]="true"
            styleClass="w-full h-10"
          />
        }

      }

      <!-- Input de imagem -->
      @else if (tipoCampo() === 'img') {

        <div class="w-full">
        <input
          #fileInput
          [id]="inputId()"
          type="file"
          [accept]="formatosAceitos()"
          [required]="obrigatorio()"
          [disabled]="desabilitado()"
          (change)="aoSelecionarArquivo($event)"
          class="hidden"
        />

        <label
          (click)="!desabilitado() && fileInput.click()"
          [class.opacity-50]="desabilitado()"
          [class.pointer-events-none]="desabilitado()"
          class="flex items-center justify-between w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded-md cursor-pointer hover:border-gray-400 transition-colors"
        >
          <span class="truncate text-gray-600">
            @if (nomeArquivo()) {
              <span class="font-medium text-gray-900">{{ nomeArquivo() }}</span>
            } @else {
              <span class="text-gray-400">{{ placeholder() || 'Selecione um arquivo...' }}</span>
            }
          </span>

          <img
            src="imgs/plus.png"
            alt="Selecionar arquivo"
            class="w-4 h-4 ml-2 shrink-0 object-contain"
          />
        </label>
      </div>

      }
      

      <!-- Input de arquivo -->
      @else if (tipoCampo() === 'file') {

        <div class="w-full">
        <input
          #fileInput
          [id]="inputId()"
          type="file"
          [accept]="formatosAceitos()"
          [required]="obrigatorio()"
          [disabled]="desabilitado()"
          (change)="aoSelecionarArquivo($event)"
          class="hidden"
        />

        <label
          (click)="!desabilitado() && fileInput.click()"
          [class.opacity-50]="desabilitado()"
          [class.pointer-events-none]="desabilitado()"
          class="flex items-center justify-between w-full h-10 px-3 text-sm bg-white border border-gray-300 rounded-md cursor-pointer hover:border-gray-400 transition-colors"
        >
          <span class="truncate text-gray-600">
            @if (nomeArquivo()) {
              <span class="font-medium text-gray-900">{{ nomeArquivo() }}</span>
            } @else {
              <span class="text-gray-400">{{ placeholder() || 'Selecione um arquivo...' }}</span>
            }
          </span>

          <img
            src="imgs/plus.png"
            alt="Selecionar arquivo"
            class="w-4 h-4 ml-2 shrink-0 object-contain"
          />
        </label>
      </div>

      }

      @if (mostrarErro()) {
          <p-message severity="error" variant="simple" size="small">
            Este campo é obrigatório.
          </p-message>
        }


    </div>
  `
})
export class InputComponent {

   // Configurações gerais
  // id = input.required<string>();
  inputId = input.required<string>();
  label = input.required<string>();
  placeholder = input<string>('');

  // Tipo de campo
  tipoCampo = input<TipoCampo>('text');

  // Tipo do input HTML (text, email, password...)
  tipo = input<string>('text');

  // Configurações de data
  formatoData = input<string>('dd/mm/yy');

  // Opções do Select
  opcoes = input<Opcao[]>([]);
  multiplo = input<boolean>(false);

  // Configurações adicionais
  obrigatorio = input<boolean>(false);
  desabilitado = input<boolean>(false);

  // Valor controlado por Signal
  valor = model<string | number| number[] | Date | File | null>('');  // Formatos aceitos pelo campo de arquivo
  formatosAceitos = input<string>('*/*');
  // Valor utilizado pelo DatePicker
  
  tocado = signal(false);
  modelos = viewChildren(NgModel);

  resetar(): void {
    this.tocado.set(false);
    this.modelos().forEach(m => m.control.reset(null));
  }

  mostrarErro = computed(() => {
    const vazio = !this.valor() || String(this.valor()).trim() === '';
    return this.obrigatorio() && this.tocado() && vazio;
  });

  mensagemErro = input<string>('Este campo é obrigatório.');

  dataSelecionada = computed<Date | null>(() => {
    const valorAtual = this.valor();

    return valorAtual instanceof Date
      ? valorAtual
      : null;
  });


  // Exibe o nome do arquivo automaticamente quando 'valor' mudar
  nomeArquivo = computed(() => {
    const arquivo = this.valor();
    return arquivo instanceof File ? arquivo.name : '';
  });

  aoSelecionarArquivo(event: Event): void {
    const input = event.target as HTMLInputElement;
    const arquivo = input.files?.[0] ?? null;
    
    // Se o seu signal 'valor' aceitar File | null:
    this.valor.set(arquivo);
  }

  fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  constructor() {
    effect(() => {
      if (!this.valor() && this.fileInput()) {
        this.fileInput()!.nativeElement.value = '';
      }
    });
  }

  

}