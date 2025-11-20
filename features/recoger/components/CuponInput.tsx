"use client";

import React from 'react';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onValidate?: (v: string) => Promise<void> | void;
}

export function CuponInput({value, onChange, onValidate}: Props) {
  return (
    <div className="flex gap-2">
      <Input placeholder="Código de cupón" value={value} onChange={(e) => onChange(e.target.value)} />
      <Button type="button" onClick={() => onValidate?.(value)}>Validar</Button>
    </div>
  );
}

export default CuponInput;
