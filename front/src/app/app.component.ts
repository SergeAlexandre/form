import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import YAML from 'yaml';
import { DynamicFormComponent } from './dynamic-form/dynamic-form.component';
import { DynamicLayout, FormContext } from './form-schema';
import { buildDefaultData } from './misc';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, DynamicFormComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  context: FormContext | null = null;

  private readonly ldapCard = `
    fields:
        - { name: name, type: string, required: true, label: "Release name", tooltip: "This will be the Release name" }
        - { name: namespace, type: string, required: true, label: Namespace, default: "default" }
        - { name: createNamespace, type: boolean, default: true, displayType: switch, label: "Create namespace", tooltip: "Create namespace if it does not exists" }
        - { name: ldapDomain, type: string, required: true, displayType: text, label: "LDAP Domain" }
        - { name: replicaCount, type: integer, required: true, default: 2, label: Replicas }
        - { name: maxUsers, type: integer, label: maxUsers }
        - { name: usage, type: string, label: Usage, displayType: textArea, tooltip: "Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template." }
        - name: admin
          required: true
          type: object
          label: Administrator
          fields:
            - { name: user, type: string, required: false, displayType: text, label: User }
            - { name: password, type: string, required: true, displayType: password, label: Password, condition: "has(admin.user) && admin.user != ''" }
        - name: config
          condition: has(admin.user) && admin.user == 'admin'
          type: object
          label: Configuration
          fields:
            - { name: user, type: string, required: true, displayType: text, label: User }
            - { name: password, type: string, required: true, displayType: password, label: Password, default: myPassword }
  `;

  private readonly pgAdminCard = `
    fields:
        - { name: name, type: string, required: true, label: "Release name", tooltip: "This will be the Release name" }
        - { name: namespace, type: string, required: true, label: Namespace, default: "default" }
        - { name: createNamespace, type: boolean, default: true, displayType: switch, label: "Create namespace", tooltip: "Create namespace if it does not exists" }
        - { name: host, type: string, required: true, displayType: text, label: Host }
        - { name: tls, type: boolean, label: "Enable TLS" }
        - { name: user, type: string, required: true, displayType: text, label: Username }
        - { name: password, type: string, required: true, displayType: password, label: Password }
        - { name: usage, type: string, label: Usage, displayType: textArea, tooltip: "Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template." }
    `;

  private readonly redisCard = `
    fields:
        - { name: name, type: string, required: true, label: "Release name", tooltip: "This will be the Release name" }
        - { name: namespace, type: string, required: true, displayType: text, label: Namespace, default: "default" }
        - { name: createNamespace, type: boolean, default: true, displayType: switch, label: "Create namespace", tooltip: "Create namespace if it does not exists" }
        - { name: usage, type: string, label: Usage, displayType: textArea, tooltip: "Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template." }
        - name: redis
          type: "object"
          label: Redis
          fields:
              - { name: replicaCount, type: integer, required: true, label: Replicas }
              - { name: password, type: string, required: true, displayType: password, label: Password, tooltip: "The Redis server password" }
        - { name: commanderEnabled, type: boolean, default: false, displayType: switch, label: "Commander enabled" }
        - name: commander
          type: "object"
          label: Commander UI
          condition: "commanderEnabled"
          fields:
            - { name: host, type: string, required: true, label: "Host", default: "redis-ui" }
            - { name: tls, type: boolean, label: "Enable TLS" }
   `;

  openPgAdmin(): void {
    this.openForm(this.pgAdminCard, 'New Pgadmin release');
  }

  openRedis(): void {
    this.openForm(this.redisCard, 'New Redis release');
  }

  openLdap(): void {
    this.openForm(this.ldapCard, 'New Ldap release');
  }

  closeDialog(): void {
    this.context = null;
  }

  private openForm(card: string, label: string): void {
    const schema = YAML.parse(card) as DynamicLayout;
    this.context = {
      schema,
      initialValues: buildDefaultData(schema.fields),
      label
    };
  }
}
